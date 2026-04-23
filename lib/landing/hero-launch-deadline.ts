/** Instante fijo del lanzamiento: 30 de abril, 10:00, GMT-5 */
export const HERO_LAUNCH_AT_ISO = "2026-04-30T10:00:00-05:00" as const;

export const HERO_LAUNCH_INFO_LINE =
  "Lanzamiento el 30 de abril a las 10:00 a. m. (GMT-5)";

export function getHeroLaunchTargetMs(): number {
  return Date.parse(HERO_LAUNCH_AT_ISO);
}
