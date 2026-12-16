<script lang="ts">
  import type { SearchWithSeed } from '../skill_tree';
  import { translateStat } from '../skill_tree';
  import { openTrade } from '../trade';

  type Props = {
    highlight: (newSeed: number, passives: number[]) => void;
    set: SearchWithSeed;
    jewel: number;
    // null means "any conqueror" — see constructQuery in trade.ts
    conqueror: string | null;
    platform: string;
    league: string;
    isLegacyTradersMode?: boolean;
  };

  const { highlight, set, jewel, conqueror, platform, league, isLegacyTradersMode = false }: Props = $props();

  const VISIBLE_CHIPS = 4;

  type Chip = { id: string; label: string; count: number };

  // One chip per distinct matched stat, counting how many notables in this result rolled
  // it (e.g. "3x <stat/notable text>"). Built straight from `set.skills` so it works for
  // every result source (live search, mass search, single-seed lookup) without depending
  // on a separately-threaded search config.
  const chips = $derived.by((): Chip[] => {
    const tally = new Map<string, { count: number; rolls: number[] }>();
    for (const skill of set.skills) {
      for (const statIdStr of Object.keys(skill.stats)) {
        const entry = tally.get(statIdStr) ?? { count: 0, rolls: [] };
        entry.count += 1;
        entry.rolls.push(skill.stats[statIdStr]);
        tally.set(statIdStr, entry);
      }
    }
    return [...tally.entries()]
      .map(([statIdStr, { count, rolls }]) => ({
        id: statIdStr,
        count,
        label: translateStat(parseInt(statIdStr), Math.max(...rolls))
      }))
      .sort((a, b) => b.count - a.count);
  });

  const visibleChips = $derived(chips.slice(0, VISIBLE_CHIPS));
  const hiddenChips = $derived(chips.slice(VISIBLE_CHIPS));

  let expanded = $state(false);

  // Chip-row interactions (expand toggle) must not bubble to the card's own
  // click/keydown handlers, which highlight the whole result on the tree.
  const toggleExpanded = (e: Event) => {
    e.stopPropagation();
    expanded = !expanded;
  };
</script>

<div
  class="my-2 border-white/50 border p-2 flex flex-col cursor-pointer"
  role="button"
  tabindex="0"
  onclick={() =>
    highlight(
      set.seed,
      set.skills.map((s) => s.passive)
    )}
  onkeydown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      highlight(
        set.seed,
        set.skills.map((s) => s.passive)
      );
    }
  }}>
  <div class="flex flex-row justify-between">
    <!-- Padding -->
    <button class="px-3 invisible">Trade</button>
    <div class="font-bold text-orange-500 text-center flex flex-col items-center">
      <span>Seed {set.seed} (weight {set.weight})</span>
      {#if set.conqueror}
        <span class="text-sm text-gray-400 font-normal">
          {set.conqueror}
          {#if set.price}- {set.price}{/if}
        </span>
      {/if}
      {#if set.listedAt}
        <span class="text-xs text-gray-500">{new Date(set.listedAt).toLocaleTimeString()}</span>
      {/if}
    </div>
    <button
      class="px-3 bg-blue-500/40 rounded self-start"
      onclick={() => openTrade(jewel, set.conqueror || conqueror, [set], platform, league, isLegacyTradersMode)}
      >Trade</button>
  </div>
  <div class="mt-2 flex flex-wrap gap-2 items-center">
    {#each visibleChips as chip (chip.id)}
      <span class="rounded-full bg-neutral-500/30 px-3 py-1 text-sm font-bold">{chip.count}x {chip.label}</span>
    {/each}
    {#if expanded}
      {#each hiddenChips as chip (chip.id)}
        <span class="rounded-full bg-neutral-500/30 px-3 py-1 text-sm font-bold">{chip.count}x {chip.label}</span>
      {/each}
    {/if}
    {#if hiddenChips.length > 0}
      <button
        type="button"
        class="rounded-full bg-neutral-500/10 px-3 py-1 text-sm text-neutral-300 hover:bg-neutral-500/20"
        onclick={toggleExpanded}
        onkeydown={toggleExpanded}>
        {expanded ? '^ Hide' : `v +${hiddenChips.length} more`}
      </button>
    {/if}
  </div>
</div>
