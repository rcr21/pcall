/**
 * @fileoverview Protected call library for javascript
 * @version 0.1.0 
 * @author Rui Reogo (@rcr21) <ruingl@proton.me>
 * @license MIT
 */

/**
 * @typedef {Object} Result - Result of the protected call.
 * @property {boolean} ok - Boolean that shows if the call succeeded or not.
 * @property {unknown} [ret] - Returned value by the function.
 * @property {Error} [err] - Error of the failed call.
 */

/**
 * Calls async functions protected.
 * @param {AsyncFunction} fn - Async function to call.
 * @param {unknown[]} args - Arguments for the function.
 * @returns {Promise<Result>} - Result of the function called.
 */
export async function pcall(fn, ...args) {
  try {
    const ret = await fn(...args);
    return {
      ok: true,
      ret,
    };
  } catch (err) {
    return {
      ok: false,
      err,
    };
  };
};

/**
 * Calls functions protected.
 * @param {Function} fn - Function to call.
 * @param {unknown[]} args - Arguments for the function.
 * @returns {Result} - Result of the function called.
 */
export function pcallSync(fn, ...args) {
  try {
    const ret = fn(...args);
    return {
      ok: true,
      ret,
    };
  } catch (err) {
    return {
      ok: false,
      err,
    };
  };
};
