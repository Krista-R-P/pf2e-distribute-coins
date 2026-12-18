/**
 * Module id follows the Foundry package folder name so the same
 * source works as pf2e-distribute-coins-dev locally and pf2e-distribute-coins in releases.
 */
const pathParts = new URL(import.meta.url).pathname.split("/modules/");
export const MODULE_ID = decodeURIComponent(pathParts[1]?.split("/")[0] ?? "pf2e-distribute-coins-dev");

/** @param {string} relativePath Path under the module root */
export function modulePath(relativePath) {
	return `modules/${MODULE_ID}/${relativePath}`;
}
