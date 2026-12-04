type Tone = "light" | "dark" | "mono";
type Props = { className?: string; tone?: Tone; title?: string };

const C = { leaf: "#18A957", forest: "#0B5E35", sprout: "#5CCB8A", pale: "#B8EBCB", sun: "#FF8A1F" };

/** QAIRA "Sprout" mark: a round q whose stem grows two leaves, with an orange sun.
 *  light = on white/mint, dark = on forest/dark green, mono = everything in currentColor. */
export function Monogram({ className, tone = "light", title = "QAIRA" }: Props) {
  const [ring, big, small, sun] =
    tone === "light" ? [C.leaf, C.forest, C.sprout, C.sun]
    : tone === "dark" ? ["#FFFFFF", C.sprout, C.pale, C.sun]
    : ["currentColor", "currentColor", "currentColor", "currentColor"];
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={title}>
      <circle cx="51.5" cy="62" r="27" fill="none" stroke={ring} strokeWidth="17" />
      <rect x="70.5" y="40" width="17" height="66" rx="8.5" fill={ring} />
      <path d="M79 44C78.5 30 87.5 18 105.5 14C107.5 30 97.5 42 79 44Z" fill={big} />
      <path d="M79 44C75.5 34 65.5 28 53.5 29C55.5 40 65.5 46 79 44Z" fill={small} />
      <circle cx="23.5" cy="24" r="9" fill={sun} />
    </svg>
  );
}

/** "qaira" wordmark: Baloo Bhaijaan 2 ExtraBold outlines (scripts/brand/build_logo.py); the i's dot is the orange sun. */
export function Wordmark({ className, sun = C.sun }: { className?: string; sun?: string }) {
  return (
    <svg viewBox="-10 -760 2328 1010" className={className} role="img" aria-label="QAIRA">
      <path fill="currentColor" d="M533 -96V181Q522 184 501.5 187.0Q481 190 457 190Q408 190 385.5 173.0Q363 156 363 110V4Q352 8 338 10Q311 16 282 16Q209 16 152.5 -13.0Q96 -42 63.5 -99.5Q31 -157 31 -241Q31 -327 65.5 -384.5Q100 -442 162.0 -471.5Q224 -501 308 -501Q364 -501 414.0 -487.0Q464 -473 490 -456Q510 -443 521.5 -425.0Q533 -407 533 -380ZM364 -132V-356Q356 -361 342.5 -364.5Q329 -368 312 -368Q278 -368 253.5 -354.0Q229 -340 216.0 -312.0Q203 -284 203 -241Q203 -178 230.5 -148.0Q258 -118 307 -118Q332 -118 350 -126Q357 -129 364 -132Z M827 -501Q936 -501 1001.5 -456.5Q1067 -412 1067 -318V-94Q1067 -68 1052.5 -51.5Q1038 -35 1018 -23Q986 -4 940.0 6.0Q894 16 835 16Q730 16 666.5 -24.5Q603 -65 603 -147Q603 -216 644.5 -253.0Q686 -290 771 -299L902 -313V-320Q902 -349 876.5 -361.5Q851 -374 803 -374Q766 -374 729.5 -366.0Q693 -358 664 -346Q651 -355 642.0 -373.5Q633 -392 633 -412Q633 -460 684 -480Q713 -491 752.5 -496.0Q792 -501 827 -501ZM835 -108Q852 -108 872.5 -111.5Q893 -115 903 -121V-201L831 -195Q803 -193 785.0 -183.0Q767 -173 767.0 -153.0Q767 -133 782.5 -120.5Q798 -108 835 -108Z M1163 -264V-479Q1174 -482 1194.5 -485.0Q1215 -488 1239 -488Q1289 -488 1311.0 -471.5Q1333 -455 1333 -408V-1Q1322 2 1301.5 5.0Q1281 8 1257 8Q1208 8 1185.5 -9.0Q1163 -26 1163 -72Z M1599 -343V-1Q1588 2 1567.5 5.0Q1547 8 1523 8Q1474 8 1451.5 -9.0Q1429 -26 1429 -72V-369Q1429 -398 1444.5 -419.5Q1460 -441 1485 -457Q1520 -478 1567.0 -489.0Q1614 -500 1664 -500Q1773 -500 1773 -423Q1773 -405 1768.0 -389.5Q1763 -374 1756 -363Q1746 -365 1732.0 -366.0Q1718 -367 1701 -367Q1676 -367 1648.0 -361.0Q1620 -355 1599 -343Z M2028 -501Q2137 -501 2202.5 -456.5Q2268 -412 2268 -318V-94Q2268 -68 2253.5 -51.5Q2239 -35 2219 -23Q2187 -4 2141.0 6.0Q2095 16 2036 16Q1931 16 1867.5 -24.5Q1804 -65 1804 -147Q1804 -216 1845.5 -253.0Q1887 -290 1972 -299L2103 -313V-320Q2103 -349 2077.5 -361.5Q2052 -374 2004 -374Q1967 -374 1930.5 -366.0Q1894 -358 1865 -346Q1852 -355 1843.0 -373.5Q1834 -392 1834 -412Q1834 -460 1885 -480Q1914 -491 1953.5 -496.0Q1993 -501 2028 -501ZM2036 -108Q2053 -108 2073.5 -111.5Q2094 -115 2104 -121V-201L2032 -195Q2004 -193 1986.0 -183.0Q1968 -173 1968.0 -153.0Q1968 -133 1983.5 -120.5Q1999 -108 2036 -108Z" />
      <circle cx="1248" cy="-621" r="94.9" fill={sun} />
    </svg>
  );
}

export function Lockup({ className, tone = "light" }: { className?: string; tone?: Tone }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`} dir="ltr">
      <Monogram className="h-9 w-9" tone={tone} />
      <Wordmark className={`h-7 w-auto ${tone === "dark" ? "text-white" : "text-forest"}`} sun={tone === "mono" ? "currentColor" : C.sun} />
    </span>
  );
}
