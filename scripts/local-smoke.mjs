const targets = [
  { name: 'API health', url: 'http://localhost:3001/health', expect: /"status"\s*:\s*"ok"/ },
  { name: 'Web app', url: 'http://localhost:3000', expect: /Bubrolinguo|__next/ },
];

async function checkTarget(target) {
  const response = await fetch(target.url);
  const body = await response.text();

  if (!response.ok) {
    throw new Error(`${target.name} returned ${response.status}`);
  }

  if (!target.expect.test(body)) {
    throw new Error(`${target.name} did not return the expected content`);
  }

  console.log(`ok - ${target.name} (${target.url})`);
}

for (const target of targets) {
  try {
    await checkTarget(target);
  } catch (error) {
    console.error(`fail - ${target.name}: ${error.message}`);
    process.exitCode = 1;
  }
}
