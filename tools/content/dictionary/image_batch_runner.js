async function imageBatch(config) {
  const root = config.root;
  if (typeof root !== 'string' || !root.startsWith('/')) throw new Error('Explicit workspace root required');
  if (!/^[a-z0-9-]+$/.test(config.group)) throw new Error('Invalid group');
  const observed = Date.parse(config.ollamaObservedAt);
  const age = Date.now() - observed;
  if (!Number.isFinite(observed) || age < 0 || age > 300000) throw new Error('Fresh usage receipt required');
  if (!Number.isFinite(config.ollamaUsedPercent) || config.ollamaUsedPercent < 0 || config.ollamaUsedPercent >= 80) throw new Error('Ollama usage ceiling or unknown usage');
  const quote = s => "'" + s.replace(/'/g, "'\\''") + "'";
  const read = await tools.exec_command({cmd: 'cat ' + quote(config.jobFile), max_output_tokens: 6000});
  const jobs = JSON.parse(read.output).jobs;
  if (!Array.isArray(jobs) || jobs.length > 5) throw new Error('Batch bound exceeded');
  let generated = 0;
  for (const job of jobs) {
    if (Date.now() - observed < 0 || Date.now() - observed > 270000) break;
    const usage = await tools.mcp__codex_app__get_usage_limits({});
    const limits = JSON.parse(usage.content.find(x => x.type === 'text').text);
    const used = limits.rateLimits?.primary?.usedPercent;
    if (!Number.isFinite(used) || used < 0 || used >= 80) throw new Error('Usage ceiling or unknown usage');
    const buckets = Object.values(limits.rateLimitsByLimitId ?? {codex: limits.rateLimits});
    for (const bucket of buckets) for (const window of [bucket.primary, bucket.secondary]) {
      if (window && (!Number.isFinite(window.usedPercent) || window.usedPercent < 0 || window.usedPercent >= 80)) throw new Error('Usage window ceiling or unknown usage');
    }
    const prompt = 'Create ONE NEW original square Polish vocabulary illustration. Target: ' + job.lemma + ' — ' + job.meaning.en + '. Scene: ' + job.illustrationBrief + ' Softly painted educational editorial illustration, clean shapes, warm off-white margin, clear160px composition. No visible text, letters, numerals, logos or mascots. The image supports the written meaning, not an image-only test. Do not reuse subjects from previous images.';
    const result = await tools.image_gen__imagegen({prompt});
    const source = result.output_hint?.match(/as (\/Users\/[^\n]+?\.png) by default/)?.[1];
    if (!source) throw new Error('No explicit returned image path; never guess file order');
    const metadata = JSON.stringify({...job, prompt, captureMethod: 'Immediate explicit result-path capture by trusted runner'});
    const output = root + '/content/dictionary/media/illustrations/' + config.group + '/word-' + job.selectionNumber + '.png';
    const evidence = root + '/content/dictionary/evidence/art-' + config.group + '/word-' + job.selectionNumber + '.json';
    const copied = await tools.exec_command({cmd: 'python3 ' + quote(root + '/tools/content/dictionary/capture_generated_image.py') + ' --source ' + quote(source) + ' --output ' + quote(output) + ' --metadata ' + quote(metadata) + ' --evidence ' + quote(evidence), max_output_tokens: 300});
    if (copied.exit_code !== 0) throw new Error('Capture failed; do not guess or overwrite');
    generated++;
    text(copied.output);
    generatedImage(result);
  }
  text({generated, remaining: jobs.length - generated, group: config.group});
}
