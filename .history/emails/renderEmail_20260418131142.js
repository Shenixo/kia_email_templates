const footer = {
  unsubscribeUrl: "https://sunjokia.com/unsubscribe",
  privacyUrl: "https://sunjokia.com/privacy",
  helpUrl: "https://sunjokia.com/help",
};

async function renderEmail(variant, data) {
  const preset = VARIANTS[variant];
  if (!preset) {
    throw new Error(`Unknown variant: "${variant}". Available: ${Object.keys(VARIANTS).join(", ")}`);
  }

  // Fetch and compile the HBS template
  const response = await fetch("emails/templates/email.hbs");
  const templateSrc = await response.text();
  const template = Handlebars.compile(templateSrc);

  // Merge preset + footer + caller data and render
  const html = template({ ...preset, ...footer, ...data });
  return html;
}