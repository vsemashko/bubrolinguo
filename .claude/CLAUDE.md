# Claude Development Guidelines

This file contains guidelines for Claude (AI assistant) when working on the Bubrolinguo project.

## Pre-Commit Checklist

**IMPORTANT:** Before committing any changes, Claude MUST complete the following checks:

### 1. Code Quality Checks

#### Linting
```bash
npm run lint --workspace @bubrolinguo/learner
npm run lint --workspace @bubrolinguo/design-system-preview
```

#### Type Checking
```bash
npm run typecheck --workspace @bubrolinguo/learner
npm run typecheck --workspace @bubrolinguo/design-system-preview
```

### 2. Security Audits

```bash
npm audit

# Do not run `npm audit fix --force`: it breaks the pinned Expo stack.
# For high/critical vulnerabilities, document in commit message
```

### 3. Tests

```bash
npm test

# One workspace
npm run test --workspace @bubrolinguo/learning-domain
```

### 4. Build Verification

```bash
npm run learner:export

# Check for build errors or warnings
```

### 5. Database Changes

If anything in `supabase/` was modified:

```bash
bash supabase/scripts/local.sh start
bash supabase/scripts/local.sh test
bash supabase/scripts/local.sh lint
```

`bash supabase/scripts/local.sh reset` destroys local learner data. Run it only when asked.

---

## Commit Message Format

Use conventional commit format:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, missing semicolons, etc
- `refactor`: Code refactor
- `test`: Adding tests
- `chore`: Maintenance

**Examples:**
```
feat(api): add exam preparation endpoints

- Implement exam attempt flow
- Add automatic grading for MC questions
- Add section-by-section submission
- Include comprehensive error handling

Closes #123
```

```
fix(vocab): correct spaced repetition algorithm

- Fix SM-2 algorithm calculation
- Add bounds checking for ease factor
- Update test cases

Fixes #456
```

---

## Code Review Checklist

Before finalizing commits:

- [ ] No console.log statements (use logger)
- [ ] No commented-out code
- [ ] All imports used
- [ ] No unused variables
- [ ] Error handling present
- [ ] Input validation added
- [ ] Security checks (SQL injection, XSS)
- [ ] Performance considerations
- [ ] Documentation updated

---

## Testing Standards

### Unit Tests
- Test business logic
- Mock external dependencies
- Aim for 80%+ coverage

### Integration Tests
- Test API endpoints
- Test database operations
- Test authentication flow

### E2E Tests
- Test critical user flows
- Test across different browsers

---

## Documentation Standards

Keep documentation current:

- Update supabase/API.md for RPC changes
- Update README.md for feature additions
- Update migration files with comments
- Add JSDoc comments to functions

---

## Error Handling

Always handle errors gracefully:

```typescript
try {
  const result = await dangerousOperation();
  return result;
} catch (error) {
  logger.error('Operation failed', { error, context });
  throw new AppError('User-friendly message', 500, 'ERROR_CODE');
}
```

---

## Security Best Practices

- ✅ Validate all input
- ✅ Sanitize user data
- ✅ Use parameterized queries
- ✅ Hash passwords with bcrypt
- ✅ Use HTTPS in production
- ✅ Implement rate limiting
- ✅ Add CORS configuration
- ✅ Use helmet for headers
- ❌ Never log sensitive data
- ❌ Never commit .env files
- ❌ Never trust client input

---

## Performance Considerations

- Use database indexes
- Implement pagination
- Cache frequent queries
- Use connection pooling
- Optimize N+1 queries
- Monitor query performance

---

## Git Workflow

1. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes with frequent commits**
   ```bash
   git add <files>
   git commit -m "feat: descriptive message"
   ```

3. **Run pre-commit checks** (see checklist above)

4. **Push to remote**
   ```bash
   git push -u origin feature/your-feature-name
   ```

5. **Create pull request**
   - Add description
   - Reference related issues
   - Request review

---

## Quick Commands Reference

```bash
npm run learner:bootstrap   # Install, start local Supabase, serve the learner on 8086
npm run learner:web         # Learner development server on 8085
npm run learner:check       # Typecheck and domain tests
npm run learner:export      # Production web export
npm run learner:backend     # Start local Supabase only
npm run design:preview      # Design gallery on 8094
```

---

## Common Issues & Solutions

### Port Already in Use
```bash
# Find process using port
lsof -i :8086
```

### Native build after reinstalling node_modules
Rerun `pod install --project-directory=ios` in `apps/learner` before building. See the runbook.

---

## Resources

- [Learner runbook](../apps/learner/RUNBOOK.md)
- [Database API](../supabase/API.md)
- [Course](../content/course/README.md) and [dictionary](../content/dictionary/README.md)

---

**Remember: Quality over speed. Take time to ensure code is clean, tested, and documented.** ✨
