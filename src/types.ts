/**
 * @fileoverview Protected call library for typescript (types.ts)
 * @version 1.1.0 
 * @author Rui Reogo (@rcr21) <ruingl@proton.me>
 * @license MIT
 */

/**
 * Result of the protected call.
 */
export interface Result<T> {
  /**
   * Boolean that shows if the call succeeded or not.
   */
  ok: boolean;
  /**
   * Returned value by the function.
   */
  ret?: T;
  /**
   * Error of the failed call.
   */
  err?: Error;
};
