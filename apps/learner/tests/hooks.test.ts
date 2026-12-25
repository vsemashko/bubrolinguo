import test from 'node:test';
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import ts from 'typescript';

const isHook = (name: string) => /^use[A-Z]/.test(name);
const isComponent = (name: string) => /^[A-Z]/.test(name);

/** The name a function goes by: function useWide() {…} or const useWide = () => … */
function nameOf(f: ts.FunctionLikeDeclaration) {
  if (f.name && ts.isIdentifier(f.name)) return f.name.text;
  let up: ts.Node = f.parent;
  while (ts.isCallExpression(up) || ts.isParenthesizedExpression(up)) up = up.parent;
  return ts.isVariableDeclaration(up) && ts.isIdentifier(up.name) ? up.name.text : '';
}

/** Hooks that React does not meet in the same order every time. It answers with an empty page. */
export function astray(code: string): string[] {
  const file = ts.createSourceFile('x.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found: string[] = [];
  function visit(node: ts.Node, owner?: { name: string; left?: number }, maybe = false) {
    if (ts.isFunctionLike(node) && 'body' in node && node.body) {
      const inner = { name: nameOf(node as ts.FunctionLikeDeclaration), left: undefined };
      node.forEachChild((child) => visit(child, inner, false));
      return;
    }
    if (ts.isCallExpression(node)) {
      const called = ts.isPropertyAccessExpression(node.expression)
        ? node.expression.name.text
        : ts.isIdentifier(node.expression)
          ? node.expression.text
          : '';
      if (isHook(called)) {
        const line = file.getLineAndCharacterOfPosition(node.getStart()).line + 1;
        const home = !!owner && (isHook(owner.name) || isComponent(owner.name));
        if (!home || maybe || owner.left !== undefined) found.push(line + ': ' + called);
      }
    }
    if (ts.isReturnStatement(node) && maybe && owner) owner.left ??= node.pos;
    node.forEachChild((child) => {
      const unsure =
        (ts.isConditionalExpression(node) && child !== node.condition) ||
        (ts.isBinaryExpression(node) &&
          child === node.right &&
          /^(&&|\|\||\?\?)$/.test(node.operatorToken.getText())) ||
        (ts.isIfStatement(node) && child !== node.expression) ||
        ts.isIterationStatement(node, false) ||
        ts.isCaseOrDefaultClause(node) ||
        ts.isCatchClause(node);
      visit(child, owner, maybe || unsure);
    });
  }
  visit(file);
  return found;
}

test('a hook behind a condition, in a loop, in a callback or after a return is found', () => {
  const inside = (body: string) => `function Page() { ${body} }`;
  for (const wrong of [
    inside('const low = useRoom() !== "full" && !useWide();'),
    inside('const x = a ? useRoom() : 0;'),
    inside('if (a) { useRoom(); }'),
    inside('for (const b of c) useRoom();'),
    inside('if (a) return null; useRoom();'),
    inside('const f = () => useRoom();'),
    'const helper = () => useRoom();',
  ])
    assert.equal(astray(wrong).length, 1, wrong);
  for (const right of [
    inside(
      'const wide = useWide(); const low = useRoom() !== "full" && !wide; if (a) return null;'
    ),
    inside('const x = useRoom() ? 1 : 2; useEffect(() => { if (a) return; b(); });'),
    'const useWide = () => useWindowDimensions().width > 900;',
    'const Page = memo(() => <p>{useRoom()}</p>);',
  ])
    assert.deepEqual(astray(right), [], right);
});

test('every screen calls its hooks in the same order every time', () => {
  const root = new URL('../', import.meta.url);
  const files = globSync(['src/**/*.{ts,tsx}', '*.tsx'], { cwd: root });
  assert(files.length > 100);
  const found = files.flatMap((file) =>
    astray(readFileSync(new URL(file, root), 'utf8')).map((where) => file + ':' + where)
  );
  assert.deepEqual(found, []);
});
