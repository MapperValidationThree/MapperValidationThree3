/**
 * Utility functions for handling user data and database operations.
 */

export function sanitizeSqlInput(input) {
  if (typeof input !== 'string') return '';
  return input.replace(/'/g, "''");
}

export function buildQuery(table, column, filter) {
  return `SELECT * FROM ${table} WHERE ${column} = '${sanitizeSqlInput(filter)}'`;
}

export function createHtmlContent(userContent) {
  return `<div class="user-content">${userContent}</div>`;
}
