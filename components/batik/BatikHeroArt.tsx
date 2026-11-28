import { cn } from "@/lib/utils";

const petals = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];
const innerPetals = [0, 45, 90, 135, 180, 225, 270, 315];

export function BatikHeroArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 620"
      className={cn("h-full w-full", className)}
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1" opacity="0.16">
        <path d="M34 616V236C34 111 135 10 260 10S486 111 486 236V616" />
        <path d="M50 616V238C50 122 144 28 260 28S470 122 470 238V616" />
        <path d="M70 616V242C70 134 155 48 260 48S450 134 450 242V616" />
      </g>

      <g stroke="currentColor" strokeWidth="1.15" opacity="0.85">
        <circle cx="260" cy="286" r="128" />
        <circle cx="260" cy="286" r="146" strokeDasharray="2 9" opacity="0.7" />
        <circle cx="260" cy="286" r="96" opacity="0.5" />

        <g>
          {petals.map((angle) => (
            <path
              key={`outer-${angle}`}
              d="M260 286C243 245 248 207 260 186C272 207 277 245 260 286Z"
              transform={`rotate(${angle} 260 286)`}
            />
          ))}
        </g>

        <g opacity="0.8">
          {innerPetals.map((angle) => (
            <path
              key={`inner-${angle}`}
              d="M260 286C251 263 254 242 260 229C266 242 269 263 260 286Z"
              transform={`rotate(${angle} 260 286)`}
            />
          ))}
        </g>

        <circle cx="260" cy="286" r="10" />
        <circle cx="260" cy="286" r="4.5" fill="currentColor" stroke="none" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <g key={`stamen-${angle}`} transform={`rotate(${angle} 260 286)`}>
            <path d="M260 272V258" />
            <circle cx="260" cy="255" r="2.4" fill="currentColor" stroke="none" />
          </g>
        ))}
      </g>

      <g
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.62"
      >
        <path d="M129 416C167 392 194 401 217 425C191 446 156 448 129 416Z" />
        <path d="M130 417C160 417 187 427 214 447" opacity="0.6" />
        <path d="M391 416C353 392 326 401 303 425C329 446 364 448 391 416Z" />
        <path d="M390 417C360 417 333 427 306 447" opacity="0.6" />
        <path d="M177 512C212 489 237 494 260 516C283 494 308 489 343 512" />
        <path d="M198 535C226 519 243 521 260 537C277 521 294 519 322 535" />
        <path d="M167 458C194 447 218 453 239 471" />
        <path d="M353 458C326 447 302 453 281 471" />
      </g>

      <g fill="currentColor" opacity="0.55">
        {[0, 18, 36, 54, 72, 90, 108, 126, 144, 162].map((angle) => (
          <circle
            key={`dot-${angle}`}
            cx="260"
            cy="286"
            r="1.5"
            transform={`rotate(${angle} 260 286) translate(0 -172)`}
          />
        ))}
      </g>

      <g stroke="currentColor" strokeWidth="1" opacity="0.35">
        <path d="M96 560C140 534 180 544 214 568" />
        <path d="M424 560C380 534 340 544 306 568" />
        <path d="M154 588C194 572 226 578 260 594C294 578 326 572 366 588" />
      </g>
    </svg>
  );
}
