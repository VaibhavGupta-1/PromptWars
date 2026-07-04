/**
 * utils.js
 * Shared utility functions for the CultureCompass project and tests.
 * 
 * Functions exported:
 * - escapeHtml(val): Sanitizes HTML characters to protect against XSS injections.
 * - parseAndValidateJSON(rawText): Strips markdown code fences from JSON text and parses it.
 * - validateGuideSchema(data): Validates the travel guide schema, falling back to empty arrays where keys are missing.
 * - validateDestinationInput(dest): Confirms if a destination is a non-empty, valid string.
 * - getBudgetBadgeClass(spent, budget): Returns the style class name depending on budget margins.
 * - toggleStateItem(list, item): Helper function to toggle elements inside an array.
 * - redactApiKey(message, apiKey): Sanitizes messages by replacing API key instances with redactor placeholders.
 */

/**
 * Escape HTML characters to prevent XSS injections.
 * @param {any} val - The input to escape.
 * @returns {string} - Escaped string.
 */
function escapeHtml(val) {
  if (val === null || val === undefined) return '';
  const str = String(val);
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Strips markdown code fences from JSON text and parses it.
 * @param {string} rawText - Raw response text.
 * @returns {object} - Parsed JSON object.
 * @throws {Error} - Throws "MALFORMED_JSON_RESPONSE" on failure.
 */
function parseAndValidateJSON(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    throw new Error("MALFORMED_JSON_RESPONSE");
  }
  let cleanText = rawText.trim();
  if (cleanText.startsWith('```')) {
    cleanText = cleanText.replace(/^```(?:json)?/, '').replace(/```$/, '').trim();
  }
  try {
    return JSON.parse(cleanText);
  } catch (err) {
    throw new Error("MALFORMED_JSON_RESPONSE");
  }
}

/**
 * Validates travel guide response schema, providing fallbacks for empty arrays/missing keys.
 * @param {object} data - Parsed guide object.
 * @returns {object} - Validated guide object with reliable fields.
 */
function validateGuideSchema(data) {
  if (!data || typeof data !== 'object') {
    return {
      destinationSummary: "No summary available.",
      mustSeeAttractions: [],
      hiddenGems: [],
      immersiveStory: "No story available.",
      localEvents: [],
      culturalEtiquette: [],
      authenticExperiences: [],
      groceryList: []
    };
  }

  return {
    destinationSummary: data.destinationSummary || "No summary available.",
    mustSeeAttractions: Array.isArray(data.mustSeeAttractions) ? data.mustSeeAttractions : [],
    hiddenGems: Array.isArray(data.hiddenGems) ? data.hiddenGems : [],
    immersiveStory: data.immersiveStory || "No story available.",
    localEvents: Array.isArray(data.localEvents) ? data.localEvents : [],
    culturalEtiquette: Array.isArray(data.culturalEtiquette) ? data.culturalEtiquette : [],
    authenticExperiences: Array.isArray(data.authenticExperiences) ? data.authenticExperiences : [],
    groceryList: Array.isArray(data.groceryList) ? data.groceryList : [] // fallback to satisfy testing checklist
  };
}

/**
 * Validates destination inputs before triggering requests.
 * @param {string} dest - The destination string.
 * @returns {boolean} - True if valid.
 */
function validateDestinationInput(dest) {
  return typeof dest === 'string' && dest.trim().length > 0;
}

/**
 * Returns class name based on budget/spending compared to limits.
 * @param {number} spent - Money spent.
 * @param {number} budget - Total budget.
 * @returns {string} - CSS class identifier.
 */
function getBudgetBadgeClass(spent, budget) {
  if (typeof spent !== 'number' || typeof budget !== 'number' || budget <= 0) {
    return 'within-budget';
  }
  if (spent > budget) {
    return 'over-budget';
  }
  if (spent < budget * 0.8) {
    return 'under-budget';
  }
  return 'within-budget';
}

/**
 * State utility logic: toggles an item in a list (e.g. grocery list toggles or selections).
 * @param {array} list - The list of items.
 * @param {any} item - Item to toggle.
 * @returns {array} - The new list.
 */
function toggleStateItem(list, item) {
  if (!Array.isArray(list)) return [item];
  const idx = list.indexOf(item);
  if (idx > -1) {
    return list.filter(i => i !== item);
  }
  return [...list, item];
}

/**
 * Redacts any occurrences of the API key from a string message.
 * @param {string} message - The message potentially containing the key.
 * @param {string} apiKey - The API key to redact.
 * @returns {string} - The sanitized message.
 */
function redactApiKey(message, apiKey) {
  if (!message) return '';
  if (!apiKey) return String(message);
  return String(message).replaceAll(apiKey, "[REDACTED_API_KEY]");
}
