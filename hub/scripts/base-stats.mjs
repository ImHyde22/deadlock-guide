// Base (level 1, no items) stats for a hero, from the raw /v1/assets/heroes and /v1/assets/items records.
const M = 39.37; // game units per metre
const r = (n, d = 1) => (n == null || Number.isNaN(n) ? null : Math.round(n * 10 ** d) / 10 ** d);

export function baseStats(h, byClass) {
  const s = h.starting_stats || {};
  const v = (k) => s[k]?.value ?? null;
  const w = byClass.get(h.items?.weapon_primary)?.weapon_info || {};
  const lvl = h.standard_level_up_upgrades || {};
  const pellets = w.bullets || 1;
  return {
    health: v("max_health"),
    healthRegen: v("base_health_regen"),
    moveSpeed: r(v("max_move_speed"), 2),
    sprint: r(v("sprint_speed"), 2),
    stamina: v("stamina"),
    lightMelee: r(v("light_melee_damage"), 0),
    heavyMelee: r(v("heavy_melee_damage"), 0),
    bulletDamage: r(w.bullet_damage, 2),
    pellets,
    dps: r(w.damage_per_second, 0),
    dpsSustained: r(w.damage_per_second_with_reload, 0),
    fireRate: r(w.shots_per_second, 2),
    clip: w.clip_size ?? null,
    // Shotguns reload one shell at a time: time a full reload from empty.
    reload: w.reload_single_bullets
      ? r((w.reload_single_bullets_initial_delay || 0) + (w.clip_size || 1) * w.reload_duration, 2)
      : r(w.reload_duration, 2),
    reloadSingle: Boolean(w.reload_single_bullets),
    headshot: w.crit_bonus_start != null ? r((w.crit_bonus_start - 1) * 100, 0) : null,
    falloffStart: w.damage_falloff_start_range != null ? r(w.damage_falloff_start_range / M, 0) : null,
    falloffEnd: w.damage_falloff_end_range != null ? r(w.damage_falloff_end_range / M, 0) : null,
    bulletSpeed: w.bullet_speed != null ? r(w.bullet_speed / M, 0) : null,
    critTaken: v("crit_damage_received_scale"),
    perBoon: {
      bulletDamage: r(lvl.MODIFIER_VALUE_BASE_BULLET_DAMAGE_FROM_LEVEL, 3),
      health: r(lvl.MODIFIER_VALUE_BASE_HEALTH_FROM_LEVEL, 1),
      spiritPower: r(lvl.MODIFIER_VALUE_TECH_POWER, 2),
      meleeDamage: r(lvl.MODIFIER_VALUE_BASE_MELEE_DAMAGE_FROM_LEVEL, 2),
    },
  };
}
