import Image, { type ImageProps } from "next/image";
import { useId } from "react";

// Os contornos usam as coordenadas das fichas em 480 × 720.
// A segunda imagem continua sendo a ficha inteira, sem recorte.
const contornos: Record<string, [string, string]> = {
  "crucifixo-de-parede": [
    "-61 122 488 488",
    "M170 164 Q169 157 180 152 L212 156 Q217 156 217 162 L217 230 L225 228 L232 228 L242 231 L248 238 L251 245 L245 249 L242 260 L304 267 Q308 268 308 273 L307 307 Q307 314 301 313 L237 309 L235 317 L234 333 L239 341 L240 355 L244 373 L247 383 L246 393 L252 414 Q254 420 243 436 L221 477 L221 483 L233 507 L236 509 L233 519 L221 520 L220 574 Q220 579 213 579 L178 581 Q169 580 169 572 L170 308 L66 301 Q58 300 59 293 L59 256 Q59 246 68 247 L170 254 Z",
  ],
  "menino-jesus-na-cruz": [
    "-4 141 414 414",
    "M169 167 L249 169 L249 191 Q266 201 267 231 L263 240 L324 242 L323 318 L280 318 L282 328 L278 354 Q269 396 249 405 L248 425 L258 439 Q261 444 249 453 L243 475 L240 479 L239 530 L165 529 L165 454 L156 446 L157 436 L165 415 L165 349 L147 337 L152 319 L82 318 L83 238 L167 239 Z",
  ],
  "imaculado-coracao-maria": [
    "12 178 460 460",
    "M176 316 Q177 305 187 284 C200 245 212 206 244 206 Q286 206 292 279 C295 314 293 334 316 354 Q329 364 339 386 L364 429 L358 443 L351 442 L351 452 Q365 467 367 484 Q366 491 353 501 Q356 525 335 531 Q330 549 305 558 L294 552 L286 544 L282 550 Q297 562 296 582 C289 620 186 617 180 584 Q179 567 187 555 L187 551 L175 536 L154 534 Q132 532 128 516 Q109 500 123 474 L121 463 L136 425 L124 426 Q143 382 172 346 L180 333 Z",
  ],
  "busto-sagrado-coracao-jesus": [
    "11 187 470 470",
    "M246 217 C276 206 297 231 301 258 L306 283 Q323 298 311 321 Q310 328 318 339 L321 355 Q322 358 329 359 L337 364 L341 372 L346 376 L351 386 Q366 390 372 408 L388 451 Q383 464 355 489 Q371 494 356 508 L353 521 Q350 541 328 547 L322 557 L310 565 Q310 587 331 598 Q351 613 319 621 Q245 638 171 620 Q141 609 161 597 Q182 583 182 558 L171 550 Q149 549 143 525 L137 506 Q129 497 141 487 Q109 466 105 449 L119 404 Q126 390 147 382 L148 376 L154 373 Q156 357 174 357 Q174 341 179 333 L186 324 Q176 305 188 286 L195 255 C202 229 223 211 246 217 Z",
  ],
};

export function FotoProduto({ src, alt, ...props }: ImageProps) {
  const id = useId();
  const url = typeof src === "string" && src.endsWith("#peca") ? src.split("#")[0] : "";
  const recorte = url && contornos[url.split("/").pop()!.replace(".webp", "")];
  if (!recorte) return <Image src={src} alt={alt} {...props} />;
  const [viewBox, d] = recorte;
  return (
    <svg viewBox={viewBox} role="img" aria-label={alt || undefined} aria-hidden={!alt}
      className={props.className} width="100%" height={props.fill ? "100%" : undefined}
      style={props.fill ? { position: "absolute", inset: 0 } : { aspectRatio: "1" }}>
      <defs><clipPath id={id}><path d={d} /></clipPath></defs>
      <image href={url} width="480" height="720" clipPath={`url(#${id})`} />
    </svg>
  );
}
