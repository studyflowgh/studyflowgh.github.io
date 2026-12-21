{
/* Test hooks (getD, render…) are exposed only on a local test server with ?dbg=1, never on the live site. */
var DBG=location.search.includes('dbg=1')&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const P={arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',shield:'<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',msg:'<path d="M20 15a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/>',compass:'<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',refresh:'<path d="M20 11a8 8 0 0 0-14.6-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.5L20 16M20 20v-4h-4"/>',trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.3 9.4a2.8 2.8 0 1 1 3.9 2.6c-.8.4-1.2 1-1.2 1.9v.4"/><path d="M12 17.2h.01"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',clip:'<path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l8-8"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',img:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',home:'<path d="M4 10.5L12 4l8 6.5V20H4z"/>',me:'<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c1.2-4 4.2-6 7.5-6s6.3 2 7.5 6"/>',video:'<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor"/>',spark:'<path d="M6 6h11a3.5 3.5 0 0 1 3.5 3.5v5A3.5 3.5 0 0 1 17 18h-5l-4.5 3v-3H6a3.5 3.5 0 0 1-3.5-3.5v-5A3.5 3.5 0 0 1 6 6z"/><circle cx="9" cy="11.5" r="1.2" fill="currentColor"/><circle cx="14.5" cy="11.5" r="1.2" fill="currentColor"/><path d="M9.5 14.5c1.3 1 2.7 1 4 0"/>',
plan:'<rect x="4" y="5" width="16" height="15" rx="4"/><path d="M4 10h16M9 3v4M15 3v4"/><circle cx="9" cy="14.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="14.5" r="1.3" fill="currentColor" stroke="none"/>',
play:'<path d="M8 5.5v13l10.5-6.5z"/>',
learn:'<path d="M3 6.5C6 5 9 5 12 7c3-2 6-2 9-.5V19c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5z"/><path d="M12 7v12.5"/>',
donxy:'<path d="M12 3l1.8 4.6L18.5 9l-4.7 1.6L12 15l-1.8-4.4L5.5 9l4.7-1.4z"/><path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
back:'<path d="M15 5l-7 7 7 7"/>',send:'<path d="M5 12h13M13 6l6 6-6 6"/>',
book:'<path d="M6 4h11a1 1 0 0 1 1 1v15H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1z"/><path d="M5 18a2 2 0 0 1 2-2h11"/>',
save:'<path d="M7 4h10v16l-5-3.5L7 20z"/>',dl:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4-4"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
chart:'<path d="M5 20V11M12 20V5M19 20v-6"/>',camera:'<rect x="3" y="7" width="18" height="13" rx="4"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l1.5-3h5L16 7"/>',
pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',hash:'<path d="M9 4L7 20M17 4l-2 16M4 9h16M3 15h16"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',pin:'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',reset:'<path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v4h4"/>',pause:'<path d="M9 6v12M15 6v12"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="2"/>',grad:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',cloud:'<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/>',help:'<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.8.4-1 1-1 1.7M12 16.5v.01"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',out:'<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5S14 15 15 15h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="11" r="1"/>',task:'<rect x="5" y="4" width="14" height="17" rx="3"/><path d="M9 4v2h6V4M9 12l2 2 4-4"/>',back2:'<path d="M15 5l-7 7 7 7"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',flame:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 1.5-5 3-6.5 0 2 .8 3.5 2.3 4C10.5 8 11 5.5 12 3z"/>'};
const ic=(k,sz=22,sw=2)=>`<svg class="ico" style="width:${sz}px;height:${sz}px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;
let DXN=0;const DONXY=()=>{const g='dxg'+(DXN++);
 // Donxy: a friendly white robot head with a headset, a black visor and softly glowing eyes and smile. Eyes blink; festive hats still fit.
 return `<svg class="dxm" viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="${g}" cx=".4" cy=".28" r=".85"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".62" stop-color="#F1F2F6"/><stop offset="1" stop-color="#D3D6DE"/></radialGradient><filter id="${g}b" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="1.2"/></filter></defs>`
 +`<path d="M9 28C9 4 55 4 55 28" fill="none" stroke="#C9CCD4" stroke-width="3.8" stroke-linecap="round"/><path d="M9 28C9 4 55 4 55 28" fill="none" stroke="#F4F5F8" stroke-width="2.6" stroke-linecap="round"/>`
 +`<ellipse cx="32" cy="34" rx="22" ry="19" fill="url(#${g})"/>`
 +`<rect x="4" y="25.5" width="9" height="16" rx="4.5" fill="#F4F5F8" stroke="#D3D6DE" stroke-width=".6"/><rect x="10.4" y="26.6" width="3.2" height="13.8" rx="1.6" fill="#1C1D22"/>`
 +`<rect x="51" y="25.5" width="9" height="16" rx="4.5" fill="#F4F5F8" stroke="#D3D6DE" stroke-width=".6"/><rect x="50.4" y="26.6" width="3.2" height="13.8" rx="1.6" fill="#1C1D22"/>`
 +`<rect x="16.5" y="24.5" width="31" height="22" rx="10" fill="#0E0F13"/><rect x="19" y="25.6" width="26" height="5" rx="2.5" fill="#fff" opacity=".07"/>`
 +`<g filter="url(#${g}b)" fill="#8FB4FF" opacity=".9"><circle cx="25.5" cy="35" r="3.4"/><circle cx="38.5" cy="35" r="3.4"/><path d="M28.5 39.6Q32 42.7 35.5 39.6" stroke="#8FB4FF" stroke-width="2.6" stroke-linecap="round" fill="none"/></g>`
 +`<circle class="eye" cx="25.5" cy="35" r="2.9" fill="#F4F8FF"/><circle class="eye" cx="38.5" cy="35" r="2.9" fill="#F4F8FF"/>`
 +`<path d="M28.5 39.6Q32 42.7 35.5 39.6" stroke="#F4F8FF" stroke-width="1.7" stroke-linecap="round" fill="none"/>`
 +`<path d="M57 41C57.5 46 53 48.4 47 48.6" stroke="#2A2C33" stroke-width="1.7" stroke-linecap="round" fill="none"/><rect x="40.5" y="46.6" width="7" height="3.8" rx="1.9" fill="#1C1D22"/>`
 +`${window.FEST&&window.festHat?window.festHat(window.FEST.hat):''}</svg>`};
const ORB=c=>`<div class="orb ${c||''}"><i></i><i></i><i></i></div>`;
const LOGO=`<div class="logo"><div class="sq"></div><svg viewBox="31 -108 618 618" role="img" aria-label="StudyFlow"><g class="bk" fill="#fff" fill-rule="evenodd"><path d="M247 352C277 352 304 352 307 352C310 351 341 351 376 351C412 351 445 351 451 350C457 350 478 350 496 350L531 350L531 348C533 344 536 336 538 330C540 321 541 315 541 307C541 292 538 281 531 271C527 264 526 264 518 261C516 260 513 259 511 258C509 258 507 257 506 257C505 256 504 256 502 255C500 255 498 254 497 254C496 253 494 252 493 252C492 252 490 251 490 251C489 251 488 250 484 249C483 249 482 248 482 248C481 248 479 247 478 247C475 246 470 244 468 243C467 243 466 242 466 242C466 242 465 242 464 242C462 241 454 238 452 238C452 237 450 237 448 236C447 236 444 235 443 234C441 234 440 233 439 233C439 233 439 233 438 233C437 232 436 232 433 230C431 230 430 230 430 229C430 229 429 229 429 229C428 229 426 228 425 228C423 227 420 226 419 226C418 225 417 225 416 224C416 224 413 223 411 222C408 222 406 221 405 220C404 220 403 220 401 219C397 218 390 215 388 214C388 214 386 214 384 213C383 212 380 211 377 210C375 210 372 209 370 208C368 207 366 207 365 206C363 205 358 204 356 203C355 203 347 200 344 198C339 197 337 196 336 196C336 196 335 195 334 195C331 194 328 193 328 193C327 193 325 194 323 195C320 196 310 200 306 202C305 202 304 202 304 202C302 203 294 206 293 207C292 207 291 208 291 208C290 208 290 208 289 208C288 209 286 209 285 210C284 210 281 212 279 212C273 214 257 221 254 222C248 225 247 225 245 226C244 226 239 228 234 230C229 232 223 235 221 236C219 236 217 237 216 238C210 240 206 242 194 247C186 250 179 253 178 253C176 253 172 255 166 258C164 259 161 260 160 260C159 261 157 261 156 262L155 262L155 266C155 270 155 270 156 270C156 270 157 270 158 270C158 269 160 269 161 268C162 268 164 268 166 267C167 266 171 265 174 264C176 264 179 263 180 262C180 262 182 262 184 261C186 260 188 260 189 260C190 259 191 259 192 258C194 258 199 256 208 254C210 253 214 252 216 251C218 250 220 250 220 250C221 249 222 249 224 248C225 248 226 248 227 248C227 247 228 247 228 247C228 247 229 247 230 246C230 246 232 246 234 245C236 244 239 244 241 243C242 242 245 242 247 241C249 240 252 239 255 238C258 237 261 236 262 236C263 236 265 235 266 235C267 234 270 234 272 233C274 232 277 232 278 231C280 230 284 229 288 228C291 227 295 226 297 225C300 224 303 223 309 221C311 220 314 220 314 220C315 219 317 219 319 218C321 217 323 217 323 217C325 216 328 215 328 216C328 216 335 231 335 232C335 232 336 233 336 234C337 235 337 236 337 236C337 237 338 238 338 239C338 240 339 241 339 242C340 244 340 246 341 247C345 260 346 276 345 288C344 301 340 312 333 322C330 325 325 330 322 332C320 333 320 333 317 334C313 334 310 334 300 336C294 336 287 337 279 338C275 338 269 338 266 338C263 339 257 339 254 340C246 340 237 341 228 342C224 342 219 342 215 342C212 343 206 343 202 344C199 344 193 344 190 344C177 346 170 346 165 346C162 347 158 347 157 347C156 347 155 347 155 347C154 348 154 352 155 352C155 353 158 353 173 352C183 352 216 352 247 352Z"/><path d="M520 257C520 256 520 248 520 247C520 247 519 247 519 246C518 246 518 246 517 246C516 245 515 245 514 244C513 244 512 244 512 244C511 243 509 243 508 242C506 241 504 240 503 240C502 239 500 239 500 239C500 239 500 239 499 238C499 238 496 237 492 236C487 234 474 228 472 227C471 227 469 226 468 226C466 225 464 224 464 224C464 224 462 223 460 223C458 222 454 220 452 220C450 219 447 218 446 217C444 216 432 212 432 211C431 211 430 210 428 210C426 209 424 208 424 208C424 208 422 208 421 207C419 206 417 205 416 205C414 204 411 203 409 202C407 201 405 200 404 200C404 200 404 200 404 200C404 200 403 200 402 200C402 199 399 198 396 197C389 194 386 193 385 192C384 192 383 192 383 192C381 191 368 186 367 185C366 185 365 184 365 184C364 184 363 184 362 183C361 183 358 182 356 181C354 180 351 179 351 179C351 179 350 179 346 177C346 176 344 176 342 175C340 174 337 173 334 172C329 170 327 170 326 170C325 171 324 171 319 173C317 174 314 176 312 176C311 176 308 178 305 179C302 180 298 182 296 183C293 184 289 186 287 186C275 192 273 192 270 194C270 194 268 195 266 195C264 196 260 198 258 198C256 199 252 201 250 202C248 202 246 204 244 204C243 205 241 206 240 206C239 207 238 207 237 207C237 207 237 207 236 208C236 208 234 208 232 209C231 210 230 210 229 210C228 211 218 215 215 216C214 217 212 217 212 218C210 218 204 221 204 221C204 221 203 221 202 221C202 222 200 222 199 223C198 223 195 224 194 225C192 226 191 226 190 226C190 227 186 228 183 229C180 231 176 232 174 233C172 234 171 234 171 234C171 234 170 235 169 235C167 236 165 237 165 237C164 237 164 236 163 234C162 233 161 231 161 231C158 225 154 213 153 204C152 200 152 186 153 182C153 178 155 171 156 169C156 168 156 167 156 166C157 164 157 163 158 163C158 162 158 162 158 162C158 160 160 159 164 157C168 155 169 154 177 150C178 150 180 148 181 148C183 147 184 146 185 146C185 145 187 144 189 143C191 142 193 141 194 141C194 140 197 139 198 138C200 137 202 136 203 136C203 136 205 135 206 134C207 134 210 132 212 131C214 130 218 128 219 127C220 127 222 126 223 125C224 125 226 124 228 123C229 122 231 121 232 120C233 120 235 118 237 118C239 117 240 116 240 116C241 116 242 115 243 114C246 113 247 112 251 110C252 110 254 108 255 108C257 107 259 106 260 105C260 105 263 103 266 102C270 100 272 99 276 96C279 95 282 93 285 92C291 89 293 87 295 86C296 86 297 85 297 85C297 85 299 84 300 83C305 81 307 80 311 78C313 77 314 76 314 76C315 75 319 73 323 71C325 70 326 70 326 69C327 69 328 69 330 70C334 73 343 79 346 80C347 81 350 82 351 83C354 85 354 85 358 88C360 89 361 90 362 90C362 90 364 91 365 92C369 95 376 99 380 102C382 103 384 104 385 105C386 105 388 107 390 108C391 109 393 110 394 111C396 111 398 113 400 114C402 115 405 117 406 118C406 118 408 119 410 120C411 121 414 123 417 125C421 128 425 130 426 130C426 130 428 132 430 133C432 134 437 137 441 140C444 142 448 144 449 145C450 145 452 147 454 148C455 149 458 150 459 151C460 152 463 153 465 155C468 157 471 158 471 159C473 160 475 161 485 167C488 169 490 170 490 170C490 171 492 172 494 173C495 174 497 175 498 175C498 175 500 177 502 178C504 179 509 182 513 184C516 187 520 189 520 189C520 189 520 188 520 182L520 176L518 175C517 174 515 172 513 172C511 170 498 161 494 159C491 157 483 151 477 147C474 146 471 143 470 143C469 142 465 139 461 137C458 134 454 132 454 132C453 131 448 128 442 124C436 120 430 116 430 116C429 115 427 114 424 112C422 110 419 108 417 108C414 106 400 96 394 92C391 90 389 89 389 88C386 87 378 82 378 81C377 81 352 64 351 64C351 63 345 60 339 55L328 48L326 49C326 49 323 51 321 52C319 53 316 54 316 55C315 55 314 56 312 57C311 57 309 58 308 59C308 59 306 60 304 61C303 62 301 63 300 64C299 64 298 65 298 65C297 65 296 66 294 67C293 68 290 69 289 69C288 70 287 71 286 71C285 72 282 73 280 74C278 76 277 76 276 77C276 77 269 81 265 83C264 84 262 84 262 85C261 85 259 86 255 88C254 89 251 91 250 92C248 92 245 94 244 95C242 95 240 97 238 98C237 98 235 100 234 100C233 101 231 102 230 102C228 103 226 104 225 105C224 106 222 107 222 107C221 107 219 108 218 109C216 110 214 111 212 112C210 113 209 114 209 114C209 114 208 115 206 116C205 116 204 117 204 117C203 117 202 118 200 119C198 120 196 121 196 121C196 121 195 122 195 122C194 122 188 126 187 126C187 126 186 126 186 127C186 127 176 132 172 134C171 135 170 136 169 136C169 136 167 137 166 138C165 138 163 140 162 140C161 141 160 141 160 141C160 141 159 141 159 142C158 142 156 143 155 144C153 145 152 146 152 146C150 147 149 148 148 151C144 157 143 161 141 171C140 176 139 182 139 191C139 196 139 201 139 203C140 204 140 206 140 207C140 211 142 219 144 224C144 228 147 236 148 237C148 238 148 238 148 238C148 238 148 239 148 240C149 240 150 242 150 244C151 246 152 248 153 250C154 251 154 253 155 254C155 255 155 255 156 255C157 255 158 254 158 254C159 254 163 252 163 252C164 252 165 252 166 251C167 250 171 249 175 247C178 246 182 244 182 244C188 242 203 236 209 233C212 232 216 230 219 229C222 228 225 226 227 226C228 225 230 224 231 224C232 224 234 223 235 222C236 222 239 221 241 220C246 218 255 214 262 211C267 209 268 209 270 208C270 208 272 207 274 206C276 206 277 205 278 204C278 204 279 204 279 204C279 204 280 204 281 203C283 202 284 202 285 201C287 201 288 200 290 200C290 199 292 199 293 198C295 198 297 197 298 196C299 196 300 195 301 195C301 195 302 195 303 194C305 193 311 191 311 191C311 191 312 190 313 190C314 189 317 188 319 188C321 187 324 186 325 185C327 184 328 184 329 184C329 184 334 186 339 188C352 193 354 194 358 195C361 196 365 198 367 199C369 199 371 200 372 201C373 201 373 201 374 201C374 202 375 202 376 202C378 203 379 203 380 204C380 204 382 204 383 205C385 206 388 207 390 208C393 209 403 212 411 216C413 216 415 217 416 218C416 218 418 218 419 219C421 220 422 220 422 220C422 220 423 220 423 220C424 221 431 224 438 226C439 227 442 228 443 228C444 228 446 229 448 230C450 231 453 232 455 233C457 233 460 234 461 235C463 236 465 236 466 237C467 238 470 238 471 239C472 239 474 240 476 241C479 242 480 242 482 243C483 244 484 244 484 244C484 244 485 244 485 244C486 245 487 245 490 246C491 247 493 247 494 248C496 248 498 249 499 250C500 250 503 251 504 252C506 252 508 253 510 254C512 255 514 256 516 256C519 258 520 258 520 257Z"/></g></svg></div>`;
const STYLES=[['clay','Clay 3D','Calm steel blue with frosted glass','background:linear-gradient(180deg,#F3F6FA,#E4EAF3)','background:linear-gradient(150deg,#5A7FB4,#2B4C76);box-shadow:inset 0 -4px 8px rgba(10,25,50,.25),inset 0 4px 8px rgba(255,255,255,.3)','background:radial-gradient(circle at 35% 30%,#FFF1C9,#F3C04F 55%,#D9A22E)'],
['glass','Liquid Glass','Frosted glass over a calm landscape','background:linear-gradient(180deg,#9ED9F0 0%,#C9EEF2 45%,#9FD6B4 100%)','background:linear-gradient(160deg,rgba(255,255,255,.8),rgba(255,255,255,.4));border:1px solid rgba(255,255,255,.9);box-shadow:0 6px 14px -8px rgba(12,60,70,.35)','background:linear-gradient(135deg,#0E7F63,#1D63AE)'],
['vivid','Vivid Gradient','Bright and colourful','background:#fff;border:1px solid #F0EDFA','background:linear-gradient(120deg,#6D5BFF,#B14CFF,#FF4FA0,#FF9B57)','background:conic-gradient(#6D5BFF,#FF4FA0,#FF9B57,#6D5BFF)'],
['blue','Classic Blue','Clear, calm and focused','background:#F4F7FF;border:1px solid #E2E8F5','background:linear-gradient(135deg,#1D4ED8,#3B82F6)','background:#2563EB'],
['pop','Playful Pop','Bold, fun and game-like','background:#FFFBF0;border:2.5px solid #111','background:#FFD43B;border:2.5px solid #111;box-shadow:3px 3px 0 #111','background:#FF6FB5;border:2.5px solid #111'],
['neon','Neon Night','Dark with glowing colour','background:#090B18','background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15)','background:conic-gradient(#22D3EE,#A855F7,#F472B6,#22D3EE);box-shadow:0 0 14px #A855F7']];
const QT_THEMES=["Peace", "Strength", "Wisdom", "Studies and hard work", "Trust and courage", "Hope and future", "Love", "Gratitude and praise", "Prayer and quiet", "Forgiveness and grace", "Purpose and character"];
const VERSES=[["Psalm 46:10","“Be still, and know that I am God. I will be exalted among the nations. I will be exalted in the earth.”",0],["Philippians 4:6-7","In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus.",0],["John 14:27","Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don’t let your heart be troubled, neither let it be fearful.",0],["Isaiah 26:3","You will keep whoever’s mind is steadfast in perfect peace, because he trusts in you.",0],["Matthew 11:28-30","“Come to me, all you who labor and are heavily burdened, and I will give you rest. Take my yoke upon you, and learn from me, for I am gentle and humble in heart; and you will find rest for your souls. For my yoke is easy, and my burden is light.”",0],["Psalm 4:8","In peace I will both lay myself down and sleep, for you, the LORD alone, make me live in safety.",0],["Colossians 3:15","And let the peace of God rule in your hearts, to which also you were called in one body, and be thankful.",0],["2 Thessalonians 3:16","Now may the Lord of peace himself give you peace at all times in all ways. The Lord be with you all.",0],["Psalm 29:11","The LORD will give strength to his people. The LORD will bless his people with peace.",0],["Romans 15:13","Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope, in the power of the Holy Spirit.",0],["Psalm 23:1-3","The LORD is my shepherd: I shall lack nothing. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul. He guides me in the paths of righteousness for his name’s sake.",0],["Psalm 62:1-2","My soul rests in God alone. My salvation is from him. He alone is my rock, my salvation, and my fortress. I will never be greatly shaken.",0],["Psalm 131:2","Surely I have stilled and quieted my soul, like a weaned child with his mother, like a weaned child is my soul within me.",0],["Isaiah 32:17","The work of righteousness will be peace, and the effect of righteousness, quietness and confidence forever.",0],["John 16:33","I have told you these things, that in me you may have peace. In the world you have trouble; but cheer up! I have overcome the world.",0],["Romans 5:1","Being therefore justified by faith, we have peace with God through our Lord Jesus Christ.",0],["Psalm 119:165","Those who love your law have great peace. Nothing causes them to stumble.",0],["Numbers 6:24-26","‘The LORD bless you, and keep you. The LORD make his face to shine on you, and be gracious to you. The LORD lift up his face toward you, and give you peace.’",0],["Psalm 85:8","I will hear what God, the LORD, will speak, for he will speak peace to his people, his saints; but let them not turn again to folly.",0],["Isaiah 54:10","For the mountains may depart, and the hills be removed; but my loving kindness will not depart from you, and my covenant of peace will not be removed, says the LORD who has mercy on you.",0],["Proverbs 14:30","The life of the body is a heart at peace, but envy rots the bones.",0],["Psalm 37:7","Rest in the LORD, and wait patiently for him. Don’t fret because of him who prospers in his way, because of the man who makes wicked plots happen.",0],["Psalm 55:22","Cast your burden on the LORD and he will sustain you. He will never allow the righteous to be moved.",0],["1 Peter 5:7","Casting all your worries on him, because he cares for you.",0],["Psalm 94:19","In the multitude of my thoughts within me, your comforts delight my soul.",0],["Psalm 116:7","Return to your rest, my soul, for the LORD has dealt bountifully with you.",0],["Exodus 14:14","The LORD will fight for you, and you shall be still.",0],["Isaiah 30:15","For thus said the Lord GOD, the Holy One of Israel, “You will be saved in returning and rest. Your strength will be in quietness and in confidence.” You refused.",0],["Psalm 127:2","It is vain for you to rise up early, to stay up late, eating the bread of toil, for he gives sleep to his loved ones.",0],["Mark 4:39","He awoke, and rebuked the wind, and said to the sea, “Peace! Be still!” The wind ceased, and there was a great calm.",0],["Psalm 3:5","I laid myself down and slept. I awakened; for the LORD sustains me.",0],["Psalm 16:8","I have set the LORD always before me. Because he is at my right hand, I shall not be moved.",0],["Psalm 121:1-2","I will lift up my eyes to the hills. Where does my help come from? My help comes from the LORD, who made heaven and earth.",0],["Psalm 121:7-8","The LORD will keep you from all evil. He will keep your soul. The LORD will keep your going out and your coming in, from this time forward, and forever more.",0],["Hebrews 4:9-10","There remains therefore a Sabbath rest for the people of God. For he who has entered into his rest has himself also rested from his works, as God did from his.",0],["Psalm 91:1-2","He who dwells in the secret place of the Most High will rest in the shadow of the Almighty. I will say of the LORD, “He is my refuge and my fortress; my God, in whom I trust.”",0],["Psalm 34:4","I sought the LORD, and he answered me, and delivered me from all my fears.",0],["Matthew 6:34","Therefore don’t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day’s own evil is sufficient.",0],["Luke 12:25-26","Which of you by being anxious can add a cubit to his height? If then you aren’t able to do even the least things, why are you anxious about the rest?",0],["John 14:1","Don’t let your heart be troubled. Believe in God. Believe also in me.",0],["Isaiah 40:31","But those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.",1],["Philippians 4:13","I can do all things through Christ, who strengthens me.",1],["Isaiah 41:10","Don’t you be afraid, for I am with you. Don’t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.",1],["2 Corinthians 12:9","He has said to me, “My grace is sufficient for you, for my power is made perfect in weakness.” Most gladly therefore I will rather glory in my weaknesses, that the power of Christ may rest on me.",1],["Psalm 28:7","The LORD is my strength and my shield. My heart has trusted in him, and I am helped. Therefore my heart greatly rejoices. With my song I will thank him.",1],["Nehemiah 8:10","Then he said to them, “Go your way. Eat the fat, drink the sweet, and send portions to him for whom nothing is prepared, for today is holy to our Lord. Don’t be grieved, for the joy of the LORD is your strength.”",1],["Psalm 73:26","My flesh and my heart fails, but God is the strength of my heart and my portion forever.",1],["Ephesians 6:10","Finally, be strong in the Lord, and in the strength of his might.",1],["Psalm 18:2","The LORD is my rock, my fortress, and my deliverer; my God, my rock, in whom I take refuge; my shield, and the horn of my salvation, my high tower.",1],["Psalm 18:32","The God who arms me with strength, and makes my way perfect?",1],["Isaiah 40:29","He gives power to the weak. He increases the strength of him who has no might.",1],["Psalm 46:1","God is our refuge and strength, a very present help in trouble.",1],["Habakkuk 3:19","LORD, the Lord, is my strength. He makes my feet like deer’s feet, and enables me to go in high places. For the music director, on my stringed instruments.",1],["2 Timothy 1:7","For God didn’t give us a spirit of fear, but of power, love, and self-control.",1],["Psalm 27:1","The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?",1],["Psalm 118:14","Yah is my strength and song. He has become my salvation.",1],["Exodus 15:2","Yah is my strength and song. He has become my salvation. This is my God, and I will praise him; my father’s God, and I will exalt him.",1],["1 Chronicles 16:11","Seek the LORD and his strength. Seek his face forever more.",1],["Psalm 105:4","Seek the LORD and his strength. Seek his face forever more.",1],["Isaiah 12:2","Behold, God is my salvation. I will trust, and will not be afraid; for Yah, the LORD, is my strength and song; and he has become my salvation.",1],["Psalm 22:19","But don’t be far off, the LORD. You are my help. Hurry to help me!",1],["Psalm 59:16","But I will sing of your strength. Yes, I will sing aloud of your loving kindness in the morning. For you have been my high tower, a refuge in the day of my distress.",1],["2 Samuel 22:33","God is my strong fortress. He makes my way perfect.",1],["Psalm 138:3","In the day that I called, you answered me. You encouraged me with strength in my soul.",1],["Colossians 1:11","Strengthened with all power, according to the might of his glory, for all endurance and perseverance with joy.",1],["1 Corinthians 16:13","Watch! Stand firm in the faith! Be courageous! Be strong!",1],["Deuteronomy 31:6","Be strong and courageous. Don’t be afraid or scared of them; for the LORD your God himself is who goes with you. He will not fail you nor forsake you.",1],["Joshua 1:9","Haven’t I commanded you? Be strong and courageous. Don’t be afraid. Don’t be dismayed, for the LORD your God is with you wherever you go.",1],["Psalm 31:24","Be strong, and let your heart take courage, all you who hope in the LORD.",1],["Zephaniah 3:17","LORD, your God, is among you, a mighty one who will save. He will rejoice over you with joy. He will calm you in his love. He will rejoice over you with singing.",1],["Psalm 61:2","From the end of the earth, I will call to you when my heart is overwhelmed. Lead me to the rock that is higher than I.",1],["Psalm 62:7","My salvation and my honor is with God. The rock of my strength, and my refuge, is in God.",1],["Isaiah 43:2","When you pass through the waters, I will be with you, and through the rivers, they will not overflow you. When you walk through the fire, you will not be burned, and flame will not scorch you.",1],["Psalm 37:39","But the salvation of the righteous is from the LORD. He is their stronghold in the time of trouble.",1],["2 Corinthians 4:16","Therefore we don’t faint, but though our outward man is decaying, yet our inward man is renewed day by day.",1],["2 Corinthians 4:8-9","We are pressed on every side, yet not crushed; perplexed, yet not to despair; pursued, yet not forsaken; struck down, yet not destroyed.",1],["Romans 8:37","No, in all these things, we are more than conquerors through him who loved us.",1],["Psalm 84:5","Blessed are those whose strength is in you, who have set their hearts on a pilgrimage.",1],["Psalm 119:28","My soul is weary with sorrow: strengthen me according to your word.",1],["Micah 7:8","Don’t rejoice against me, my enemy. When I fall, I will arise. When I sit in darkness, the LORD will be a light to me.",1],["James 1:5","But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.",2],["Proverbs 3:5-6","Trust in the LORD with all your heart, and don’t lean on your own understanding. In all your ways acknowledge him, and he will make your paths straight.",2],["Proverbs 2:6","For the LORD gives wisdom. Out of his mouth comes knowledge and understanding.",2],["Proverbs 1:7","The fear of the LORD is the beginning of knowledge; but the foolish despise wisdom and instruction.",2],["Proverbs 4:7","Wisdom is supreme. Get wisdom. Yes, though it costs all your possessions, get understanding.",2],["Proverbs 9:10","The fear of the LORD is the beginning of wisdom. The knowledge of the Holy One is understanding.",2],["Proverbs 16:3","Commit your deeds to the LORD, and your plans shall succeed.",2],["Proverbs 16:9","A man’s heart plans his course, but the LORD directs his steps.",2],["Proverbs 18:15","The heart of the discerning gets knowledge. The ear of the wise seeks knowledge.",2],["Proverbs 19:20","Listen to counsel and receive instruction, that you may be wise in your latter end.",2],["Proverbs 12:15","The way of a fool is right in his own eyes, but he who is wise listens to counsel.",2],["Proverbs 15:22","Where there is no counsel, plans fail; but in a multitude of counselors they are established.",2],["Proverbs 3:13-14","Happy is the man who finds wisdom, the man who gets understanding. For her good profit is better than getting silver, and her return is better than fine gold.",2],["Proverbs 8:11","For wisdom is better than rubies. All the things that may be desired can’t be compared to it.",2],["Proverbs 24:5","A wise man has great power; and a knowledgeable man increases strength.",2],["Ecclesiastes 7:12","For wisdom is a defense, even as money is a defense; but the excellency of knowledge is that wisdom preserves the life of him who has it.",2],["Daniel 2:20-21","Daniel answered, Blessed be the name of God forever and ever; for wisdom and might are his. He changes the times and the seasons. He removes kings, and sets up kings. He gives wisdom to the wise, and knowledge to those who have understanding.",2],["Psalm 90:12","So teach us to count our days, that we may gain a heart of wisdom.",2],["Psalm 111:10","The fear of the LORD is the beginning of wisdom. All those who do his work have a good understanding. His praise endures forever!",2],["Psalm 119:105","Your word is a lamp to my feet, and a light for my path.",2],["Psalm 119:130","The entrance of your words gives light. It gives understanding to the simple.",2],["Psalm 32:8","I will instruct you and teach you in the way which you shall go. I will counsel you with my eye on you.",2],["Colossians 2:2-3","That their hearts may be comforted, they being knit together in love, and gaining all riches of the full assurance of understanding, that they may know the mystery of God, both of the Father and of Christ, in whom all the treasures of wisdom and knowledge are hidden.",2],["Colossians 3:16","Let the word of Christ dwell in you richly; in all wisdom teaching and admonishing one another with psalms, hymns, and spiritual songs, singing with grace in your heart to the Lord.",2],["Proverbs 11:2","When pride comes, then comes shame, but with humility comes wisdom.",2],["Proverbs 13:20","One who walks with wise men grows wise, but a companion of fools suffers harm.",2],["Proverbs 1:5","That the wise man may hear, and increase in learning; that the man of understanding may attain to sound counsel.",2],["Proverbs 10:17","He is in the way of life who heeds correction, but he who forsakes reproof leads others astray.",2],["Proverbs 17:27","He who spares his words has knowledge. He who is even tempered is a man of understanding.",2],["Proverbs 21:5","The plans of the diligent surely lead to profit; and everyone who is hasty surely rushes to poverty.",2],["James 3:17","But the wisdom that is from above is first pure, then peaceful, gentle, reasonable, full of mercy and good fruits, without partiality, and without hypocrisy.",2],["Ecclesiastes 12:13","This is the end of the matter. All has been heard. Fear God and keep his commandments; for this is the whole duty of man.",2],["Proverbs 23:12","Apply your heart to instruction, and your ears to the words of knowledge.",2],["Proverbs 22:29","Do you see a man skilled in his work? He will serve kings. He won’t serve obscure men.",2],["Isaiah 30:21","And when you turn to the right hand, and when you turn to the left, your ears will hear a voice behind you, saying, “This is the way. Walk in it.”",2],["Psalm 25:4-5","Show me your ways, the LORD. Teach me your paths. Guide me in your truth, and teach me, For you are the God of my salvation, I wait for you all day long.",2],["Psalm 143:8","Cause me to hear your loving kindness in the morning, for I trust in you. Cause me to know the way in which I should walk, for I lift up my soul to you.",2],["Proverbs 4:23","Keep your heart with all diligence, for out of it is the wellspring of life.",2],["Proverbs 4:25-26","Let your eyes look straight ahead. Fix your gaze directly before you. Make the path of your feet level. Let all of your ways be established.",2],["Psalm 19:7-8","The LORD’s law is perfect, restoring the soul. The LORD’s covenant is sure, making wise the simple. The LORD’s precepts are right, rejoicing the heart. The LORD’s commandment is pure, enlightening the eyes.",2],["Colossians 3:23-24","And whatever you do, work heartily, as for the Lord, and not for men, knowing that from the Lord you will receive the reward of the inheritance; for you serve the Lord Christ.",3],["Proverbs 13:4","The soul of the sluggard desires, and has nothing, but the desire of the diligent shall be fully satisfied.",3],["Proverbs 10:4","He becomes poor who works with a lazy hand, but the hand of the diligent brings wealth.",3],["Proverbs 12:24","The hands of the diligent ones shall rule, but laziness ends in slave labor.",3],["Proverbs 14:23","In all hard work there is profit, but the talk of the lips leads only to poverty.",3],["Ecclesiastes 9:10","Whatever your hand finds to do, do it with your might; for there is no work, nor plan, nor knowledge, nor wisdom, in Sheol, where you are going.",3],["2 Timothy 2:15","Give diligence to present yourself approved by God, a workman who doesn’t need to be ashamed, properly handling the Word of Truth.",3],["Daniel 1:17","Now as for these four youths, God gave them knowledge and skill in all learning and wisdom; and Daniel had understanding in all visions and dreams.",3],["Galatians 6:9","Let’s not be weary in doing good, for we will reap in due season, if we don’t give up.",3],["1 Corinthians 15:58","Therefore, my beloved brothers, be steadfast, immovable, always abounding in the Lord’s work, because you know that your labor is not in vain in the Lord.",3],["Proverbs 6:6-8","Go to the ant, you sluggard. Consider her ways, and be wise; which having no chief, overseer, or ruler, provides her bread in the summer, and gathers her food in the harvest.",3],["Proverbs 20:13","Don’t love sleep, lest you come to poverty. Open your eyes, and you shall be satisfied with bread.",3],["Proverbs 27:23","Know well the state of your flocks, and pay attention to your herds.",3],["1 Timothy 4:12","Let no man despise your youth; but be an example to those who believe, in word, in your way of life, in love, in spirit, in faith, and in purity.",3],["1 Timothy 4:15","Be diligent in these things. Give yourself wholly to them, that your progress may be revealed to all.",3],["Philippians 3:13-14","Brothers, I don’t regard myself as yet having taken hold, but one thing I do: forgetting the things which are behind, and stretching forward to the things which are before, I press on toward the goal for the prize of the high calling of God in Christ Jesus.",3],["Hebrews 12:1-2","Therefore let’s also, seeing we are surrounded by so great a cloud of witnesses, lay aside every weight and the sin which so easily entangles us, and let’s run with perseverance the race that is set before us, looking to Jesus, the author and perfecter of faith, who for the joy that was set before him endured the cross, despising its shame, and has sat down at the right hand of the throne of God.",3],["1 Corinthians 9:24","Don’t you know that those who run in a race all run, but one receives the prize? Run like that, that you may win.",3],["Ecclesiastes 11:6","In the morning sow your seed, and in the evening don’t withhold your hand; for you don’t know which will prosper, whether this or that, or whether they both will be equally good.",3],["Proverbs 24:27","Prepare your work outside, and get your fields ready. Afterwards, build your house.",3],["Luke 2:52","And Jesus increased in wisdom and stature, and in favor with God and men.",3],["Psalm 90:17","Let the favor of the Lord our God be on us. Establish the work of our hands for us. Yes, establish the work of our hands.",3],["Proverbs 1:8-9","My son, listen to your father’s instruction, and don’t forsake your mother’s teaching: for they will be a garland to grace your head, and chains around your neck.",3],["Ecclesiastes 12:1","Remember also your Creator in the days of your youth, before the evil days come, and the years draw near, when you will say, “I have no pleasure in them;”",3],["Psalm 119:9","How can a young man keep his way pure? By living according to your word.",3],["Psalm 119:11","I have hidden your word in my heart, that I might not sin against you.",3],["Proverbs 3:1-2","My son, don’t forget my teaching; but let your heart keep my commandments: for they will add to you length of days, years of life, and peace.",3],["Proverbs 4:13","Take firm hold of instruction. Don’t let her go. Keep her, for she is your life.",3],["Proverbs 15:14","The heart of one who has understanding seeks knowledge, but the mouths of fools feed on folly.",3],["Joshua 1:8","This book of the law shall not depart from your mouth, but you shall meditate on it day and night, that you may observe to do according to all that is written in it; for then you shall make your way prosperous, and then you shall have good success.",3],["2 Chronicles 15:7","But you be strong, and don’t let your hands be slack; for your work will be rewarded.",3],["Haggai 2:4","Yet now be strong, Zerubbabel,’ says the LORD. ‘Be strong, Joshua, son of Jehozadak, the high priest. Be strong, all you people of the land,’ says the LORD, ‘and work, for I am with you,’ says the LORD of Armies.",3],["1 Thessalonians 4:11-12","And that you make it your ambition to lead a quiet life, and to do your own business, and to work with your own hands, even as we instructed you; that you may walk properly toward those who are outside, and may have need of nothing.",3],["Romans 12:11","Not lagging in diligence; fervent in spirit; serving the Lord.",3],["Ephesians 5:15-16","Therefore watch carefully how you walk, not as unwise, but as wise, redeeming the time, because the days are evil.",3],["Proverbs 28:19","One who works his land will have an abundance of food; but one who chases fantasies will have his fill of poverty.",3],["Proverbs 10:5","He who gathers in summer is a wise son, but he who sleeps during the harvest is a son who causes shame.",3],["Isaiah 50:4","The Lord GOD has given me the tongue of those who are taught, that I may know how to sustain with words him who is weary. He awakens morning by morning, he awakens my ear to hear as those who are taught.",3],["2 Peter 1:5-7","Yes, and for this very cause adding on your part all diligence, in your faith supply moral excellence; and in moral excellence, knowledge; and in knowledge, self-control; and in self-control perseverance; and in perseverance godliness; and in godliness brotherly affection; and in brotherly affection, love.",3],["Proverbs 3:5","Trust in the LORD with all your heart, and don’t lean on your own understanding.",4],["Psalm 56:3","When I am afraid, I will put my trust in you.",4],["Psalm 9:10","Those who know your name will put their trust in you, for you, the LORD, have not forsaken those who seek you.",4],["Psalm 20:7","Some trust in chariots, and some in horses, but we trust in the name of the LORD our God.",4],["Psalm 37:5","Commit your way to the LORD. Trust also in him, and he will do this.",4],["Psalm 37:3-4","Trust in the LORD, and do good. Dwell in the land, and enjoy safe pasture. Also delight yourself in the LORD, and he will give you the desires of your heart.",4],["Psalm 31:14-15","But I trust in you, the LORD. I said, “You are my God.” My times are in your hand. Deliver me from the hand of my enemies, and from those who persecute me.",4],["Psalm 112:7","He will not be afraid of evil news. His heart is steadfast, trusting in the LORD.",4],["Psalm 125:1","Those who trust in the LORD are as Mount Zion, which can’t be moved, but remains forever.",4],["Isaiah 26:4","Trust in the LORD forever; for in Yah, the LORD, is an everlasting Rock.",4],["Jeremiah 17:7-8","Blessed is the man who trusts in the LORD, and whose confidence is in the LORD. For he will be as a tree planted by the waters, who spreads out its roots by the river, and will not fear when heat comes, but its leaf will be green, and will not be concerned in the year of drought. It won’t cease from yielding fruit.",4],["Nahum 1:7","The LORD is good, a stronghold in the day of trouble; and he knows those who take refuge in him.",4],["Romans 8:28","We know that all things work together for good for those who love God, for those who are called according to his purpose.",4],["Psalm 27:14","Wait for the LORD. Be strong, and let your heart take courage. Yes, wait for the LORD.",4],["Psalm 34:8","Oh taste and see that the LORD is good. Blessed is the man who takes refuge in him.",4],["Psalm 40:1-2","I waited patiently for the LORD. He turned to me, and heard my cry. He brought me up also out of a horrible pit, out of the miry clay. He set my feet on a rock, and gave me a firm place to stand.",4],["Psalm 18:30","As for God, his way is perfect. The LORD’s word is tried. He is a shield to all those who take refuge in him.",4],["Proverbs 29:25","The fear of man proves to be a snare, but whoever puts his trust in the LORD is kept safe.",4],["Hebrews 13:6","So that with good courage we say, “The Lord is my helper. I will not fear. What can man do to me?”",4],["Psalm 118:6","The LORD is on my side. I will not be afraid. What can man do to me?",4],["Isaiah 41:13","For I, the LORD your God, will hold your right hand, saying to you, ‘Don’t be afraid. I will help you.’",4],["Romans 8:31","What then shall we say about these things? If God is for us, who can be against us?",4],["Psalm 23:4","Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me. Your rod and your staff, they comfort me.",4],["Deuteronomy 31:8","The LORD himself is who goes before you. He will be with you. He will not fail you nor forsake you. Don’t be afraid. Don’t be discouraged.",4],["Joshua 1:7","Only be strong and very courageous. Be careful to observe to do according to all the law which Moses my servant commanded you. Don’t turn from it to the right hand or to the left, that you may have good success wherever you go.",4],["1 Chronicles 28:20","David said to Solomon his son, Be strong and courageous, and do it. Don’t be afraid, nor be dismayed; for the LORD God, even my God, is with you. He will not fail you, nor forsake you, until all the work for the service of the LORD’s house is finished.",4],["Isaiah 35:4","Tell those who have a fearful heart, Be strong! Don’t be afraid! Behold, your God will come with vengeance, God’s retribution. He will come and save you.",4],["Psalm 27:3","Though an army should encamp against me, my heart shall not fear. Though war should rise against me, even then I will be confident.",4],["Matthew 14:27","But immediately Jesus spoke to them, saying, “Cheer up! It is I! Don’t be afraid.”",4],["Mark 5:36","But Jesus, when he heard the message spoken, immediately said to the ruler of the synagogue, “Don’t be afraid, only believe.”",4],["Psalm 91:4","He will cover you with his feathers. Under his wings you will take refuge. His faithfulness is your shield and rampart.",4],["Psalm 91:11","For he will put his angels in charge of you, to guard you in all your ways.",4],["2 Chronicles 20:15","And he said, Listen, all Judah, and you inhabitants of Jerusalem, and you, king Jehoshaphat. The LORD says to you, ‘Don’t be afraid, and don’t be dismayed because of this great multitude; for the battle is not yours, but God’s.",4],["Psalm 145:18","The LORD is near to all those who call on him, to all who call on him in truth.",4],["Lamentations 3:25-26","The LORD is good to those who wait for him, to the soul who seeks him. It is good that a man should hope and quietly wait for the salvation of the LORD.",4],["Psalm 62:8","Trust in him at all times, you people. Pour out your heart before him. God is a refuge for us.",4],["Hebrews 11:1","Now faith is assurance of things hoped for, proof of things not seen.",4],["Hebrews 11:6","Without faith it is impossible to be well pleasing to him, for he who comes to God must believe that he exists, and that he is a rewarder of those who seek him.",4],["Mark 11:24","Therefore I tell you, all things whatever you pray and ask for, believe that you have received them, and you shall have them.",4],["Matthew 17:20","He said to them, Because of your unbelief. For most certainly I tell you, if you have faith as a grain of mustard seed, you will tell this mountain, ‘Move from here to there,’ and it will move; and nothing will be impossible for you.",4],["Jeremiah 29:11","For I know the thoughts that I think toward you, says the LORD, thoughts of peace, and not of evil, to give you hope and a future.",5],["Romans 15:4","For whatever things were written before were written for our learning, that through perseverance and through encouragement of the Scriptures we might have hope.",5],["Romans 5:3-5","Not only this, but we also rejoice in our sufferings, knowing that suffering produces perseverance; and perseverance, proven character; and proven character, hope: and hope doesn’t disappoint us, because God’s love has been poured into our hearts through the Holy Spirit who was given to us.",5],["Psalm 42:11","Why are you in despair, my soul? Why are you disturbed within me? Hope in God! For I shall still praise him, the saving help of my countenance, and my God.",5],["Lamentations 3:22-23","It is because of the LORD’s loving kindnesses that we are not consumed, because his compassion doesn’t fail. They are new every morning. Great is your faithfulness.",5],["Hebrews 10:23","Let’s hold fast the confession of our hope without wavering; for he who promised is faithful.",5],["Romans 12:12","Rejoicing in hope; enduring in troubles; continuing steadfastly in prayer.",5],["Psalm 33:20-22","Our soul has waited for the LORD. He is our help and our shield. For our heart rejoices in him, because we have trusted in his holy name. Let your loving kindness be on us, the LORD, since we have hoped in you.",5],["Psalm 71:14","But I will always hope, and will add to all of your praise.",5],["Proverbs 23:18","Indeed surely there is a future hope, and your hope will not be cut off.",5],["Isaiah 43:18-19","Don’t remember the former things, and don’t consider the things of old. Behold, I will do a new thing. It springs out now. Don’t you know it? I will even make a way in the wilderness, and rivers in the desert.",5],["Philippians 1:6","Being confident of this very thing, that he who began a good work in you will complete it until the day of Jesus Christ.",5],["Psalm 138:8","The LORD will fulfill that which concerns me. Your loving kindness, the LORD, endures forever. Don’t forsake the works of your own hands.",5],["2 Corinthians 5:17","Therefore if anyone is in Christ, he is a new creation. The old things have passed away. Behold, all things have become new.",5],["Revelation 21:4","He will wipe away every tear from their eyes. Death will be no more; neither will there be mourning, nor crying, nor pain, any more. The first things have passed away.",5],["Romans 8:18","For I consider that the sufferings of this present time are not worthy to be compared with the glory which will be revealed toward us.",5],["1 Peter 1:3","Blessed be the God and Father of our Lord Jesus Christ, who according to his great mercy caused us to be born again to a living hope through the resurrection of Jesus Christ from the dead.",5],["Psalm 130:5","I wait for the LORD. My soul waits. I hope in his word.",5],["Micah 7:7","But as for me, I will look to the LORD. I will wait for the God of my salvation. My God will hear me.",5],["Psalm 39:7","Now, Lord, what do I wait for? My hope is in you.",5],["Isaiah 40:8","The grass withers, the flower fades; but the word of our God stands forever.",5],["Psalm 30:5","For his anger is but for a moment. His favor is for a lifetime. Weeping may stay for the night, but joy comes in the morning.",5],["Psalm 126:5-6","Those who sow in tears will reap in joy. He who goes out weeping, carrying seed for sowing, will certainly come again with joy, carrying his sheaves.",5],["Joel 2:25-26","I will restore to you the years that the swarming locust has eaten, the great locust, the grasshopper, and the caterpillar, my great army, which I sent among you. You will have plenty to eat, and be satisfied, and will praise the name of the LORD, your God, who has dealt wondrously with you; and my people will never again be disappointed.",5],["Ephesians 3:20","Now to him who is able to do exceedingly abundantly above all that we ask or think, according to the power that works in us.",5],["Psalm 37:23-24","A man’s steps are established by the LORD. He delights in his way. Though he stumble, he shall not fall, for the LORD holds him up with his hand.",5],["Proverbs 19:21","There are many plans in a man’s heart, but the LORD’s counsel will prevail.",5],["Psalm 16:11","You will show me the path of life. In your presence is fullness of joy. In your right hand there are pleasures forever more.",5],["Jeremiah 31:3","The LORD appeared of old to me, saying, Yes, I have loved you with an everlasting love. Therefore I have drawn you with loving kindness.",5],["Isaiah 58:11","And the LORD will guide you continually, satisfy your soul in dry places, and make your bones strong. You will be like a watered garden, and like a spring of water whose waters don’t fail.",5],["Psalm 65:11","You crown the year with your bounty. Your carts overflow with abundance.",5],["Isaiah 61:3","To provide for those who mourn in Zion, to give to them a garland for ashes, the oil of joy for mourning, the garment of praise for the spirit of heaviness, that they may be called trees of righteousness, the planting of the LORD, that he may be glorified.",5],["Habakkuk 2:3","For the vision is yet for the appointed time, and it hurries toward the end, and won’t prove false. Though it takes time, wait for it; because it will surely come. It won’t delay.",5],["Psalm 34:18","The LORD is near to those who have a broken heart, and saves those who have a crushed spirit.",5],["Psalm 147:3","He heals the broken in heart, and binds up their wounds.",5],["1 Peter 5:10","But may the God of all grace, who called you to his eternal glory by Christ Jesus, after you have suffered a little while, perfect, establish, strengthen, and settle you.",5],["Romans 8:38-39","For I am persuaded that neither death, nor life, nor angels, nor principalities, nor things present, nor things to come, nor powers, nor height, nor depth, nor any other created thing will be able to separate us from God’s love which is in Christ Jesus our Lord.",5],["John 10:10","The thief only comes to steal, kill, and destroy. I came that they may have life, and may have it abundantly.",5],["Psalm 27:13","I am still confident of this: I will see the goodness of the LORD in the land of the living.",5],["Isaiah 60:1","Arise, shine; for your light has come, and the LORD’s glory has risen on you.",5],["1 Corinthians 13:4-7","Love is patient and is kind. Love doesn’t envy. Love doesn’t brag, is not proud, doesn’t behave itself inappropriately, doesn’t seek its own way, is not provoked, takes no account of evil; doesn’t rejoice in unrighteousness, but rejoices with the truth; bears all things, believes all things, hopes all things, and endures all things.",6],["John 3:16","For God so loved the world, that he gave his one and only Son, that whoever believes in him should not perish, but have eternal life.",6],["1 John 4:19","We love him, because he first loved us.",6],["1 John 4:7-8","Beloved, let’s love one another, for love is of God; and everyone who loves has been born of God, and knows God. He who doesn’t love doesn’t know God, for God is love.",6],["Romans 5:8","But God commends his own love toward us, in that while we were yet sinners, Christ died for us.",6],["John 15:12-13","This is my commandment, that you love one another, even as I have loved you. Greater love has no one than this, that someone lay down his life for his friends.",6],["1 John 3:18","My little children, let’s not love in word only, or with the tongue only, but in deed and truth.",6],["1 Peter 4:8","And above all things be earnest in your love among yourselves, for love covers a multitude of sins.",6],["Romans 12:10","In love of the brothers be tenderly affectionate to one another; in honor preferring one another.",6],["Galatians 5:22-23","But the fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faith, gentleness, and self-control. Against such things there is no law.",6],["Ephesians 4:2-3","With all lowliness and humility, with patience, bearing with one another in love, being eager to keep the unity of the Spirit in the bond of peace.",6],["Ephesians 4:32","And be kind to one another, tender hearted, forgiving each other, just as God also in Christ forgave you.",6],["Colossians 3:12-14","Put on therefore, as God’s chosen ones, holy and beloved, a heart of compassion, kindness, lowliness, humility, and perseverance; bearing with one another, and forgiving each other, if any man has a complaint against any; even as Christ forgave you, so you also do. Above all these things, walk in love, which is the bond of perfection.",6],["John 13:34-35","A new commandment I give to you, that you love one another. Just as I have loved you, you also love one another. By this everyone will know that you are my disciples, if you have love for one another.",6],["1 John 4:16","We know and have believed the love which God has for us. God is love, and he who remains in love remains in God, and God remains in him.",6],["Psalm 136:1","Give thanks to the LORD, for he is good; for his loving kindness endures forever.",6],["Psalm 103:8","The LORD is merciful and gracious, slow to anger, and abundant in loving kindness.",6],["Psalm 103:11-12","For as the heavens are high above the earth, so great is his loving kindness toward those who fear him. As far as the east is from the west, so far has he removed our transgressions from us.",6],["Isaiah 49:15-16","Can a woman forget her nursing child, that she should not have compassion on the son of her womb? Yes, these may forget, yet I will not forget you! Behold, I have engraved you on the palms of my hands. Your walls are continually before me.",6],["Romans 13:10","Love doesn’t harm a neighbor. Love therefore is the fulfillment of the law.",6],["Matthew 22:37-39","Jesus said to him, ‘You shall love the Lord your God with all your heart, with all your soul, and with all your mind.’ This is the first and great commandment. A second likewise is this, ‘You shall love your neighbor as yourself.’",6],["1 Corinthians 16:14","Let all that you do be done in love.",6],["Proverbs 17:17","A friend loves at all times; and a brother is born for adversity.",6],["Proverbs 10:12","Hatred stirs up strife, but love covers all wrongs.",6],["Luke 6:31","As you would like people to do to you, do exactly so to them.",6],["Luke 6:35","But love your enemies, and do good, and lend, expecting nothing back; and your reward will be great, and you will be children of the Most High; for he is kind toward the unthankful and evil.",6],["Micah 6:8","He has shown you, O man, what is good. What does the LORD require of you, but to act justly, to love mercy, and to walk humbly with your God?",6],["Psalm 86:15","But you, Lord, are a merciful and gracious God, slow to anger, and abundant in loving kindness and truth.",6],["Ephesians 3:17-19","That Christ may dwell in your hearts through faith, to the end that you, being rooted and grounded in love, may be strengthened to comprehend with all the saints what is the width and length and height and depth, and to know Christ’s love which surpasses knowledge, that you may be filled with all the fullness of God.",6],["1 John 3:1","See how great a love the Father has given to us, that we should be called children of God! For this cause the world doesn’t know us, because it didn’t know him.",6],["Song of Solomon 8:7","Many waters can’t quench love, neither can floods drown it. If a man would give all the wealth of his house for love, he would be utterly scorned.",6],["Hosea 11:4","I drew them with cords of a man, with ties of love; and I was to them like those who lift up the yoke on their necks; and I bent down to him and I fed him.",6],["Psalm 36:7","How precious is your loving kindness, God! The children of men take refuge under the shadow of your wings.",6],["Psalm 63:3","Because your loving kindness is better than life, my lips shall praise you.",6],["Romans 12:9","Let love be without hypocrisy. Abhor that which is evil. Cling to that which is good.",6],["Galatians 6:2","Bear one another’s burdens, and so fulfill the law of Christ.",6],["Hebrews 13:1-2","Let brotherly love continue. Don’t forget to show hospitality to strangers, for in doing so, some have entertained angels without knowing it.",6],["James 2:8","However, if you fulfill the royal law according to the Scripture, “You shall love your neighbor as yourself,” you do well.",6],["1 Thessalonians 5:16-18","Always rejoice. Pray without ceasing. In everything give thanks, for this is the will of God in Christ Jesus toward you.",7],["Psalm 100:4-5","Enter into his gates with thanksgiving, and into his courts with praise. Give thanks to him, and bless his name. For the LORD is good. His loving kindness endures forever, his faithfulness to all generations.",7],["Psalm 107:1","Give thanks to the LORD, for he is good, for his loving kindness endures forever.",7],["Psalm 118:24","This is the day that the LORD has made. We will rejoice and be glad in it!",7],["Psalm 103:1-2","Praise the LORD, my soul! All that is within me, praise his holy name! Praise the LORD, my soul, and don’t forget all his benefits.",7],["Psalm 9:1","I will give thanks to the LORD with my whole heart. I will tell of all your marvelous works.",7],["Psalm 34:1","I will bless the LORD at all times. His praise will always be in my mouth.",7],["Psalm 136:26","Oh give thanks to the God of heaven; for his loving kindness endures forever.",7],["Colossians 3:17","Whatever you do, in word or in deed, do all in the name of the Lord Jesus, giving thanks to God the Father, through him.",7],["Philippians 4:4","Rejoice in the Lord always! Again I will say, “Rejoice!”",7],["Psalm 95:1-2","Oh come, let’s sing to the LORD. Let’s shout aloud to the rock of our salvation! Let’s come before his presence with thanksgiving. Let’s extol him with songs!",7],["Psalm 150:6","Let everything that has breath praise Yah! Praise Yah!",7],["Psalm 145:3","Great is the LORD, and greatly to be praised! His greatness is unsearchable.",7],["Psalm 63:3-4","Because your loving kindness is better than life, my lips shall praise you. So I will bless you while I live. I will lift up my hands in your name.",7],["Psalm 92:1-2","It is a good thing to give thanks to the LORD, to sing praises to your name, Most High, to proclaim your loving kindness in the morning, and your faithfulness every night.",7],["Psalm 69:30","I will praise the name of God with a song, and will magnify him with thanksgiving.",7],["Psalm 106:1","Praise the LORD! Give thanks to the LORD, for he is good, for his loving kindness endures forever.",7],["James 1:17","Every good gift and every perfect gift is from above, coming down from the Father of lights, with whom can be no variation, nor turning shadow.",7],["Ephesians 5:19-20","Speaking to one another in psalms, hymns, and spiritual songs; singing and making melody in your heart to the Lord; giving thanks always concerning all things in the name of our Lord Jesus Christ, to God, even the Father.",7],["Colossians 2:6-7","As therefore you received Christ Jesus, the Lord, walk in him, rooted and built up in him, and established in the faith, even as you were taught, abounding in it in thanksgiving.",7],["Psalm 16:6","The lines have fallen to me in pleasant places. Yes, I have a good inheritance.",7],["Psalm 23:5-6","You prepare a table before me in the presence of my enemies. You anoint my head with oil. My cup runs over. Surely goodness and loving kindness shall follow me all the days of my life, and I will dwell in the LORD’s house forever.",7],["Psalm 40:3","He has put a new song in my mouth, even praise to our God. Many shall see it, and fear, and shall trust in the LORD.",7],["Psalm 96:1-2","Sing to the LORD a new song! Sing to the LORD, all the earth. Sing to the LORD! Bless his name! Proclaim his salvation from day to day!",7],["Psalm 104:33","I will sing to the LORD as long as I live. I will sing praise to my God while I have any being.",7],["Psalm 113:3","From the rising of the sun to its going down, the LORD’s name is to be praised.",7],["Psalm 146:2","While I live, I will praise the LORD. I will sing praises to my God as long as I exist.",7],["Isaiah 25:1","LORD, you are my God. I will exalt you! I will praise your name, for you have done wonderful things, things planned long ago, in complete faithfulness and truth.",7],["Hebrews 13:15","Through him, then, let’s offer up a sacrifice of praise to God continually, that is, the fruit of lips which proclaim allegiance to his name.",7],["Psalm 19:1","The heavens declare the glory of God. The expanse shows his handiwork.",7],["Psalm 8:3-4","When I consider your heavens, the work of your fingers, the moon and the stars, which you have ordained; what is man, that you think of him? What is the son of man, that you care for him?",7],["Psalm 139:14","I will give thanks to you, for I am fearfully and wonderfully made. Your works are wonderful. My soul knows that very well.",7],["Psalm 121:3-4","He will not allow your foot to be moved. He who keeps you will not slumber. Behold, he who keeps Israel will neither slumber nor sleep.",7],["Lamentations 3:24","“The LORD is my portion,” says my soul. “Therefore I will hope in him.”",7],["Psalm 68:19","Blessed be the Lord, who daily bears our burdens, even the God who is our salvation.",7],["Psalm 65:9","You visit the earth, and water it. You greatly enrich it. The river of God is full of water. You provide them grain, for so you have ordained it.",7],["Psalm 145:9","The LORD is good to all. His tender mercies are over all his works.",7],["Psalm 147:1","Praise Yah, for it is good to sing praises to our God; for it is pleasant and fitting to praise him.",7],["Revelation 4:11","“Worthy are you, our Lord and God, the Holy One, to receive the glory, the honor, and the power, for you created all things, and because of your desire they existed, and were created!”",7],["Matthew 6:6","But you, when you pray, enter into your inner room, and having shut your door, pray to your Father who is in secret, and your Father who sees in secret will reward you openly.",8],["Jeremiah 33:3","‘Call to me, and I will answer you, and will show you great and difficult things, which you don’t know.’",8],["Philippians 4:6","In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God.",8],["Psalm 5:3","LORD, in the morning you will hear my voice. In the morning I will lay my requests before you, and will watch expectantly.",8],["1 John 5:14-15","This is the boldness which we have toward him, that if we ask anything according to his will, he listens to us. And if we know that he listens to us, whatever we ask, we know that we have the petitions which we have asked of him.",8],["Matthew 7:7-8","Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you. For everyone who asks receives. He who seeks finds. To him who knocks it will be opened.",8],["James 5:16","Confess your offenses to one another, and pray for one another, that you may be healed. The insistent prayer of a righteous person is powerfully effective.",8],["Romans 8:26","In the same way, the Spirit also helps our weaknesses, for we don’t know how to pray as we ought. But the Spirit himself makes intercession for us with groanings which can’t be uttered.",8],["Psalm 66:19-20","But most certainly, God has listened. He has heard the voice of my prayer. Blessed be God, who has not turned away my prayer, nor his loving kindness from me.",8],["Mark 1:35","Early in the morning, while it was still dark, he rose up and went out, and departed into a deserted place, and prayed there.",8],["Luke 5:16","But he withdrew himself into the desert, and prayed.",8],["Psalm 19:14","Let the words of my mouth and the meditation of my heart be acceptable in your sight, the LORD, my rock, and my redeemer.",8],["Psalm 139:23-24","Search me, God, and know my heart. Try me, and know my thoughts. See if there is any wicked way in me, and lead me in the everlasting way.",8],["Psalm 51:10","Create in me a clean heart, O God. Renew a right spirit within me.",8],["Psalm 86:11","Teach me your way, the LORD. I will walk in your truth. Make my heart undivided to fear your name.",8],["Psalm 119:18","Open my eyes, that I may see wondrous things out of your law.",8],["Psalm 63:1","God, you are my God. I will earnestly seek you. My soul thirsts for you. My flesh longs for you, in a dry and weary land, where there is no water.",8],["Psalm 42:1-2","As the deer pants for the water brooks, so my soul pants after you, God. My soul thirsts for God, for the living God. When shall I come and appear before God?",8],["Psalm 27:4","One thing I have asked of the LORD, that I will seek after: that I may dwell in the LORD’s house all the days of my life, to see the LORD’s beauty, and to inquire in his temple.",8],["Psalm 84:10","For a day in your courts is better than a thousand. I would rather be a doorkeeper in the house of my God, than to dwell in the tents of wickedness.",8],["Isaiah 55:6","Seek the LORD while he may be found. Call on him while he is near.",8],["Hebrews 4:16","Let’s therefore draw near with boldness to the throne of grace, that we may receive mercy and may find grace for help in time of need.",8],["Ephesians 6:18","With all prayer and requests, praying at all times in the Spirit, and being watchful to this end in all perseverance and requests for all the saints.",8],["Colossians 4:2","Continue steadfastly in prayer, watching in it with thanksgiving.",8],["1 Thessalonians 5:17","Pray without ceasing.",8],["Lamentations 3:40-41","Let us search and try our ways, and turn again to the LORD. Let’s lift up our heart with our hands to God in the heavens.",8],["Matthew 6:9-10","Pray like this: ‘Our Father in heaven, may your name be kept holy. Let your Kingdom come. Let your will be done on earth as it is in heaven.",8],["Matthew 6:33","But seek first God’s Kingdom, and his righteousness; and all these things will be given to you as well.",8],["Psalm 34:15","The LORD’s eyes are toward the righteous. His ears listen to their cry.",8],["Psalm 55:17","Evening, morning, and at noon, I will cry out in distress. He will hear my voice.",8],["Psalm 116:1-2","I love the LORD, because he listens to my voice, and my cries for mercy. Because he has turned his ear to me, therefore I will call on him as long as I live.",8],["Zechariah 13:9","I will bring the third part into the fire, and will refine them as silver is refined, and will test them like gold is tested. They will call on my name, and I will hear them. I will say, ‘It is my people;’ and they will say, ‘The LORD is my God.’",8],["Isaiah 65:24","It will happen that before they call, I will answer; and while they are yet speaking, I will hear.",8],["Psalm 17:6","I have called on you, for you will answer me, God. Turn your ear to me. Hear my speech.",8],["Psalm 61:1-2","Hear my cry, God. Listen to my prayer. From the end of the earth, I will call to you when my heart is overwhelmed. Lead me to the rock that is higher than I.",8],["Psalm 141:2","Let my prayer be set before you like incense; the lifting up of my hands like the evening sacrifice.",8],["Daniel 6:10","When Daniel knew that the writing was signed, he went into his house (now his windows were open in his room toward Jerusalem) and he kneeled on his knees three times a day, and prayed, and gave thanks before his God, as he did before.",8],["1 John 1:9","If we confess our sins, he is faithful and righteous to forgive us the sins, and to cleanse us from all unrighteousness.",9],["Psalm 103:12","As far as the east is from the west, so far has he removed our transgressions from us.",9],["Isaiah 1:18","Come now, and let’s reason together, says the LORD: Though your sins are as scarlet, they shall be as white as snow. Though they are red like crimson, they shall be as wool.",9],["Ephesians 1:7","In whom we have our redemption through his blood, the forgiveness of our trespasses, according to the riches of his grace.",9],["Ephesians 2:8-9","For by grace you have been saved through faith, and that not of yourselves; it is the gift of God, not of works, that no one would boast.",9],["Romans 3:23-24","For all have sinned, and fall short of the glory of God; being justified freely by his grace through the redemption that is in Christ Jesus.",9],["Romans 6:23","For the wages of sin is death, but the free gift of God is eternal life in Christ Jesus our Lord.",9],["Romans 8:1","There is therefore now no condemnation to those who are in Christ Jesus, who don’t walk according to the flesh, but according to the Spirit.",9],["2 Corinthians 5:21","For him who knew no sin he made to be sin on our behalf; so that in him we might become the righteousness of God.",9],["Micah 7:18-19","Who is a God like you, who pardons iniquity, and passes over the disobedience of the remnant of his heritage? He doesn’t retain his anger forever, because he delights in loving kindness. He will again have compassion on us. He will tread our iniquities under foot; and you will cast all their sins into the depths of the sea.",9],["Psalm 32:1","Blessed is he whose disobedience is forgiven, whose sin is covered.",9],["Psalm 32:5","I acknowledged my sin to you. I didn’t hide my iniquity. I said, I will confess my transgressions to the LORD, and you forgave the iniquity of my sin.",9],["Psalm 51:1-2","Have mercy on me, God, according to your loving kindness. According to the multitude of your tender mercies, blot out my transgressions. Wash me thoroughly from my iniquity. Cleanse me from my sin.",9],["Psalm 86:5","For you, Lord, are good, and ready to forgive, abundant in loving kindness to all those who call on you.",9],["Psalm 130:3-4","If you, Yah, kept a record of sins, Lord, who could stand? But there is forgiveness with you, therefore you are feared.",9],["Isaiah 43:25","I, even I, am he who blots out your transgressions for my own sake; and I will not remember your sins.",9],["Isaiah 55:7","Let the wicked forsake his way, and the unrighteous man his thoughts. Let him return to the LORD, and he will have mercy on him, to our God, for he will freely pardon.",9],["Acts 3:19","Repent therefore, and turn again, that your sins may be blotted out, so that there may come times of refreshing from the presence of the Lord.",9],["Colossians 1:13-14","Who delivered us out of the power of darkness, and translated us into the Kingdom of the Son of his love, in whom we have our redemption, the forgiveness of our sins.",9],["Colossians 3:13","Bearing with one another, and forgiving each other, if any man has a complaint against any; even as Christ forgave you, so you also do.",9],["Matthew 6:14-15","For if you forgive men their trespasses, your heavenly Father will also forgive you. But if you don’t forgive men their trespasses, neither will your Father forgive your trespasses.",9],["Luke 6:37","Don’t judge, and you won’t be judged. Don’t condemn, and you won’t be condemned. Set free, and you will be set free.",9],["Titus 3:4-5","But when the kindness of God our Savior and his love toward mankind appeared, not by works of righteousness which we did ourselves, but according to his mercy, he saved us through the washing of regeneration and renewing by the Holy Spirit.",9],["Hebrews 8:12","For I will be merciful to their unrighteousness. I will remember their sins and lawless deeds no more.",9],["Lamentations 3:22","It is because of the LORD’s loving kindnesses that we are not consumed, because his compassion doesn’t fail.",9],["Ezekiel 36:26","I will also give you a new heart, and I will put a new spirit within you. I will take away the stony heart out of your flesh, and I will give you a heart of flesh.",9],["John 8:36","If therefore the Son makes you free, you will be free indeed.",9],["Galatians 5:1","Stand firm therefore in the liberty by which Christ has made us free, and don’t be entangled again with a yoke of bondage.",9],["2 Corinthians 9:8","And God is able to make all grace abound to you, that you, always having all sufficiency in everything, may abound to every good work.",9],["John 1:16","From his fullness we all received grace upon grace.",9],["Romans 5:20","The law came in that the trespass might abound; but where sin abounded, grace abounded more exceedingly.",9],["James 4:6","But he gives more grace. Therefore it says, “God resists the proud, but gives grace to the humble.”",9],["1 Peter 5:5-6","Likewise, you younger ones, be subject to the elder. Yes, all of you clothe yourselves with humility, to subject yourselves to one another; for “God resists the proud, but gives grace to the humble.” Humble yourselves therefore under the mighty hand of God, that he may exalt you in due time.",9],["Psalm 145:8","The LORD is gracious, merciful, slow to anger, and of great loving kindness.",9],["Joel 2:13","Tear your heart, and not your garments, and turn to the LORD, your God; for he is gracious and merciful, slow to anger, and abundant in loving kindness, and relents from sending calamity.",9],["Luke 15:20","He arose, and came to his father. But while he was still far off, his father saw him, and was moved with compassion, and ran, and fell on his neck, and kissed him.",9],["Romans 10:9","That if you will confess with your mouth that Jesus is Lord, and believe in your heart that God raised him from the dead, you will be saved.",9],["John 6:37","All those whom the Father gives me will come to me. He who comes to me I will in no way throw out.",9],["Revelation 3:20","Behold, I stand at the door and knock. If anyone hears my voice and opens the door, then I will come in to him, and will dine with him, and he with me.",9],["2 Peter 3:9","The Lord is not slow concerning his promise, as some count slowness; but he is patient with us, not wishing that anyone should perish, but that all should come to repentance.",9],["Ephesians 2:10","For we are his workmanship, created in Christ Jesus for good works, which God prepared before that we would walk in them.",10],["Matthew 5:14-16","You are the light of the world. A city located on a hill can’t be hidden. Neither do you light a lamp, and put it under a measuring basket, but on a stand; and it shines to all who are in the house. Even so, let your light shine before men; that they may see your good works, and glorify your Father who is in heaven.",10],["Romans 12:2","Don’t be conformed to this world, but be transformed by the renewing of your mind, so that you may prove what is the good, well-pleasing, and perfect will of God.",10],["Romans 12:1","Therefore I urge you, brothers, by the mercies of God, to present your bodies a living sacrifice, holy, acceptable to God, which is your spiritual service.",10],["Galatians 2:20","I have been crucified with Christ, and it is no longer I who live, but Christ lives in me. That life which I now live in the flesh, I live by faith in the Son of God, who loved me, and gave himself up for me.",10],["Philippians 2:3-4","Doing nothing through rivalry or through conceit, but in humility, each counting others better than himself; each of you not just looking to his own things, but each of you also to the things of others.",10],["Philippians 2:14-15","Do all things without complaining and arguing, that you may become blameless and harmless, children of God without defect in the middle of a crooked and perverse generation, among whom you are seen as lights in the world.",10],["Philippians 4:8","Finally, brothers, whatever things are true, whatever things are honorable, whatever things are just, whatever things are pure, whatever things are lovely, whatever things are of good report: if there is any virtue and if there is any praise, think about these things.",10],["1 Corinthians 10:31","Whether therefore you eat, or drink, or whatever you do, do all to the glory of God.",10],["1 Samuel 16:7","But the LORD said to Samuel, “Don’t look on his face, or on the height of his stature, because I have rejected him; for I don’t see as man sees. For man looks at the outward appearance, but the LORD looks at the heart.”",10],["Psalm 139:13-14","For you formed my inmost being. You knit me together in my mother’s womb. I will give thanks to you, for I am fearfully and wonderfully made. Your works are wonderful. My soul knows that very well.",10],["Jeremiah 1:5","“Before I formed you in the womb, I knew you. Before you were born, I sanctified you. I have appointed you a prophet to the nations.”",10],["1 Peter 2:9","But you are a chosen race, a royal priesthood, a holy nation, a people for God’s own possession, that you may proclaim the excellence of him who called you out of darkness into his marvelous light.",10],["Proverbs 22:1","A good name is more desirable than great riches, and loving favor is better than silver and gold.",10],["Proverbs 11:3","The integrity of the upright shall guide them, but the perverseness of the treacherous shall destroy them.",10],["Proverbs 10:9","He who walks blamelessly walks surely, but he who perverts his ways will be found out.",10],["Proverbs 20:11","Even a child makes himself known by his doings, whether his work is pure, and whether it is right.",10],["Psalm 1:1-3","Blessed is the man who doesn’t walk in the counsel of the wicked, nor stand on the path of sinners, nor sit in the seat of scoffers; but his delight is in the LORD’s law. On his law he meditates day and night. He will be like a tree planted by the streams of water, that produces its fruit in its season, whose leaf also does not wither. Whatever he does shall prosper.",10],["Psalm 15:1-2","LORD, who shall dwell in your sanctuary? Who shall live on your holy hill? He who walks blamelessly and does what is right, and speaks truth in his heart.",10],["Matthew 5:8-9","Blessed are the pure in heart, for they shall see God. Blessed are the peacemakers, for they shall be called children of God.",10],["Matthew 5:3-6","Blessed are the poor in spirit, for theirs is the Kingdom of Heaven. Blessed are those who mourn, for they shall be comforted. Blessed are the gentle, for they shall inherit the earth. Blessed are those who hunger and thirst after righteousness, for they shall be filled.",10],["James 1:19-20","So, then, my beloved brothers, let every man be swift to hear, slow to speak, and slow to anger; for the anger of man doesn’t produce the righteousness of God.",10],["James 1:22","But be doers of the word, and not only hearers, deluding your own selves.",10],["James 4:17","To him therefore who knows to do good, and doesn’t do it, to him it is sin.",10],["Galatians 6:7","Don’t be deceived. God is not mocked, for whatever a man sows, that he will also reap.",10],["Titus 2:7-8","In all things be showing yourself an example of good works. In your teaching, be showing integrity, seriousness, incorruptibility, and soundness of speech that can’t be condemned, that he who opposes you may be ashamed, having no evil thing to say about us.",10],["1 Timothy 6:11","But you, man of God, flee these things, and follow after righteousness, godliness, faith, love, perseverance, and gentleness.",10],["2 Timothy 2:22","Flee from youthful lusts; but pursue righteousness, faith, love, and peace with those who call on the Lord out of a pure heart.",10],["Romans 12:21","Don’t be overcome by evil, but overcome evil with good.",10],["Romans 12:18","If it is possible, as much as it is up to you, be at peace with all men.",10],["Proverbs 15:1","A gentle answer turns away wrath, but a harsh word stirs up anger.",10],["Proverbs 16:32","One who is slow to anger is better than the mighty; one who rules his spirit, than he who takes a city.",10],["Proverbs 27:17","Iron sharpens iron; so a man sharpens his friend’s countenance.",10],["Ecclesiastes 4:9-10","Two are better than one, because they have a good reward for their labor. For if they fall, the one will lift up his fellow; but woe to him who is alone when he falls, and doesn’t have another to lift him up.",10],["Hebrews 10:24-25","Let’s consider how to provoke one another to love and good works, not forsaking our own assembling together, as the custom of some is, but exhorting one another, and so much the more as you see the Day approaching.",10],["Matthew 7:12","Therefore whatever you desire for men to do to you, you shall also do to them; for this is the law and the prophets.",10],["John 15:5","I am the vine. You are the branches. He who remains in me and I in him bears much fruit, for apart from me you can do nothing.",10],["Mark 10:45","For the Son of Man also came not to be served, but to serve, and to give his life as a ransom for many.",10],["Isaiah 6:8","I heard the Lord’s voice, saying, “Whom shall I send, and who will go for us?” Then I said, “Here I am. Send me!”",10]];
const CAT={jhs:['Mathematics','English Language','Integrated Science','Social Studies','Computing','RME','Creative Arts and Design','Ghanaian Language','French','Career Technology'],
    shs:['Core Mathematics','English Language','Integrated Science','Social Studies','Elective Mathematics','Physics','Chemistry','Biology','Economics','Geography','Government','History','Literature in English','Business Management','Financial Accounting','ICT','French']};
const PROG={"Computer Science": ["Introduction to Programming", "Data Structures and Algorithms", "Discrete Mathematics", "Computer Architecture", "Database Systems", "Operating Systems", "Software Engineering", "Computer Networks", "Web Development", "Artificial Intelligence", "Calculus", "Linear Algebra"], "Information Technology": ["Programming Fundamentals", "Networking Essentials", "Database Management", "Web Technologies", "Systems Analysis and Design", "Cybersecurity Basics", "IT Project Management", "Cloud Computing"], "Computer Engineering": ["Engineering Mathematics", "Digital Logic Design", "Microprocessors and Microcontrollers", "Computer Architecture", "Embedded Systems", "Data Structures and Algorithms", "Computer Networks", "Signals and Systems"], "Cybersecurity": ["Introduction to Cybersecurity", "Network Security", "Cryptography", "Ethical Hacking", "Digital Forensics", "Operating Systems", "Security Policy and Law", "Programming for Security"], "Data Science and Analytics": ["Probability and Statistics", "Programming with Python", "Data Wrangling", "Machine Learning", "Data Visualisation", "Database Systems", "Linear Algebra", "Big Data Technologies"], "Information Systems": ["Introduction to Information Systems", "Systems Analysis and Design", "Database Management", "Business Process Management", "E-Commerce", "IT Project Management", "Enterprise Systems", "Management Information Systems"], "Electrical Engineering": ["Engineering Mathematics", "Circuit Theory", "Electronics", "Digital Systems", "Signals and Systems", "Electromagnetic Fields", "Power Systems", "Control Systems"], "Mechanical Engineering": ["Engineering Mathematics", "Engineering Drawing", "Statics", "Dynamics", "Thermodynamics", "Fluid Mechanics", "Strength of Materials", "Manufacturing Processes"], "Civil Engineering": ["Engineering Mathematics", "Surveying", "Structural Analysis", "Soil Mechanics", "Fluid Mechanics", "Construction Materials", "Highway Engineering", "Hydrology"], "Chemical Engineering": ["Engineering Mathematics", "Material and Energy Balances", "Chemical Engineering Thermodynamics", "Fluid Mechanics", "Heat and Mass Transfer", "Reaction Engineering", "Process Control", "Unit Operations"], "Petroleum Engineering": ["Engineering Mathematics", "Petroleum Geology", "Reservoir Engineering", "Drilling Engineering", "Production Engineering", "Well Logging", "Fluid Mechanics", "Petroleum Economics"], "Mining Engineering": ["Engineering Mathematics", "Mine Surveying", "Rock Mechanics", "Mine Planning and Design", "Explosives and Blasting", "Mineral Processing", "Mine Ventilation", "Mine Health and Safety"], "Geological Engineering": ["Physical Geology", "Mineralogy", "Petrology", "Structural Geology", "Geophysics", "Hydrogeology", "Engineering Geology", "Field Mapping"], "Geomatic Engineering": ["Surveying", "Geodesy", "Photogrammetry", "Remote Sensing", "Geographic Information Systems", "Cartography", "Land Surveying and Cadastre", "Engineering Mathematics"], "Biomedical Engineering": ["Engineering Mathematics", "Anatomy and Physiology for Engineers", "Biomechanics", "Biomaterials", "Medical Instrumentation", "Biomedical Signal Processing", "Medical Imaging", "Electronics"], "Mechatronics Engineering": ["Engineering Mathematics", "Electronics", "Mechanics of Machines", "Sensors and Actuators", "Microcontrollers", "Control Systems", "Robotics", "PLC and Industrial Automation"], "Aerospace Engineering": ["Engineering Mathematics", "Aerodynamics", "Flight Mechanics", "Aircraft Structures", "Propulsion", "Thermodynamics", "Avionics", "Control Systems"], "Materials Engineering": ["Engineering Mathematics", "Materials Science", "Physical Metallurgy", "Polymers", "Ceramics and Composites", "Corrosion", "Materials Testing", "Thermodynamics of Materials"], "Telecommunication Engineering": ["Engineering Mathematics", "Signals and Systems", "Analogue and Digital Communication", "Electromagnetic Waves", "Antennas and Propagation", "Mobile Communication", "Optical Fibre Communication", "Computer Networks"], "Renewable Energy Engineering": ["Engineering Mathematics", "Thermodynamics", "Solar Energy Systems", "Wind Energy", "Bioenergy", "Energy Storage", "Power Electronics", "Energy Policy and Economics"], "Agricultural Engineering": ["Engineering Mathematics", "Farm Machinery", "Soil and Water Engineering", "Irrigation and Drainage", "Post-Harvest Engineering", "Farm Structures", "Hydrology", "Engineering Drawing"], "Automotive Engineering": ["Engineering Mathematics", "Engine Technology", "Automotive Electrical Systems", "Vehicle Transmission Systems", "Fuel and Emission Systems", "Vehicle Diagnostics", "Workshop Practice", "Technical Drawing"], "Electrical/Electronic Engineering (HND)": ["Technical Mathematics", "Electrical Principles", "Electronics", "Electrical Installation", "Electrical Machines", "Instrumentation", "Workshop Practice", "Technical Drawing"], "Mechanical Engineering (HND)": ["Technical Mathematics", "Workshop Technology", "Engineering Drawing", "Strength of Materials", "Thermodynamics", "Machine Tools", "Maintenance Engineering", "Production Technology"], "Welding and Fabrication": ["Technical Mathematics", "Welding Processes", "Metallurgy", "Fabrication Technology", "Blueprint Reading", "Welding Inspection and Testing", "Workshop Safety", "Technical Drawing"], "Refrigeration and Air Conditioning": ["Technical Mathematics", "Refrigeration Principles", "Air Conditioning Systems", "Thermodynamics", "Electrical Controls", "Installation and Servicing", "Workshop Practice", "Technical Drawing"], "Building Technology": ["Building Construction", "Construction Materials", "Building Drawing", "Building Services", "Measurement and Quantities", "Site Management", "Structural Mechanics", "Construction Law"], "Construction Technology and Management": ["Building Construction", "Construction Planning", "Estimating and Costing", "Project Management", "Construction Materials", "Health and Safety in Construction", "Contract Administration", "Building Services"], "Quantity Surveying": ["Measurement of Building Works", "Construction Technology", "Estimating and Tendering", "Contract Law", "Construction Economics", "Cost Planning", "Building Services", "Project Management"], "Estate Management": ["Principles of Valuation", "Land Economics", "Property Management", "Land Law", "Building Construction", "Real Estate Finance", "Urban Planning", "Land Administration"], "Interior Design and Upholstery": ["Design Fundamentals", "Interior Design Studio", "Furniture Design", "Upholstery Technology", "Colour and Lighting", "Technical Drawing", "Computer-Aided Design", "Materials and Finishes"], "Wood Technology": ["Wood Science", "Furniture Production", "Wood Machining", "Joinery and Carpentry", "Wood Finishing", "Technical Drawing", "Workshop Practice", "Timber Engineering"], "Food Technology": ["Food Chemistry", "Food Microbiology", "Food Processing", "Food Preservation", "Food Quality and Safety", "Nutrition", "Food Packaging", "Food Product Development"], "Hospitality Management": ["Introduction to Hospitality", "Food and Beverage Management", "Front Office Operations", "Housekeeping Management", "Catering and Culinary Arts", "Hospitality Marketing", "Hospitality Accounting", "Customer Service"], "Tourism, Leisure and Events Management": ["Introduction to Tourism", "Events Planning", "Tour Operations", "Tourism Marketing", "Heritage and Culture", "Travel Agency Operations", "Leisure Management", "Sustainable Tourism"], "Fashion Design and Textiles": ["Fashion Illustration", "Pattern Drafting", "Garment Construction", "Textile Science", "Fashion Marketing", "Draping", "History of Fashion", "Computer-Aided Fashion Design"], "Industrial Art": ["Drawing", "Basic Design", "Painting", "Sculpture", "Ceramics", "Textiles", "Graphic Design", "Art History"], "Graphic Design": ["Drawing", "Typography", "Graphic Design Studio", "Digital Imaging", "Branding and Identity", "Illustration", "Print Production", "Web and UI Design"], "Printing Technology": ["Printing Processes", "Pre-press Technology", "Colour Science", "Print Finishing", "Packaging Design", "Digital Printing", "Print Management", "Graphic Design"], "Secretaryship and Management Studies": ["Office Management", "Business Communication", "Keyboarding and Document Processing", "Records Management", "Principles of Management", "Business Law", "Computer Applications", "Human Resource Management"], "Statistics and Finance": ["Probability", "Statistical Methods", "Financial Mathematics", "Corporate Finance", "Sampling Techniques", "Time Series Analysis", "Statistical Computing", "Investment Analysis"], "Medical Laboratory Technology": ["Human Anatomy and Physiology", "Haematology", "Clinical Chemistry", "Medical Microbiology", "Parasitology", "Blood Transfusion Science", "Histopathology", "Laboratory Management"], "Pharmacy Technology": ["Pharmaceutical Chemistry", "Pharmacology", "Dispensing Practice", "Pharmaceutics", "Anatomy and Physiology", "Pharmacy Law and Ethics", "Community Pharmacy", "Drug Store Management"], "Medicine": ["Anatomy", "Physiology", "Biochemistry", "Pathology", "Pharmacology", "Microbiology", "Community Health", "Clinical Skills"], "Nursing": ["Anatomy and Physiology", "Fundamentals of Nursing", "Microbiology", "Pharmacology", "Medical-Surgical Nursing", "Community Health Nursing", "Mental Health Nursing", "Maternal and Child Health"], "Midwifery": ["Anatomy and Physiology", "Fundamentals of Midwifery", "Antenatal Care", "Labour and Delivery", "Postnatal Care", "Neonatal Care", "Reproductive Health", "Pharmacology"], "Pharmacy": ["Pharmaceutical Chemistry", "Pharmacology", "Pharmaceutics", "Pharmacognosy", "Physiology", "Biochemistry", "Clinical Pharmacy"], "Physician Assistantship": ["Anatomy", "Physiology", "Pathophysiology", "Clinical Medicine", "Pharmacology", "Physical Diagnosis", "Paediatrics", "Obstetrics and Gynaecology"], "Medical Laboratory Science": ["Human Anatomy and Physiology", "Haematology", "Clinical Chemistry", "Medical Microbiology", "Immunology", "Histopathology", "Molecular Biology", "Blood Transfusion Science"], "Public Health": ["Introduction to Public Health", "Epidemiology", "Biostatistics", "Environmental Health", "Health Promotion", "Nutrition", "Health Policy and Management", "Disease Control"], "Dentistry": ["Anatomy", "Physiology", "Oral Biology", "Dental Materials", "Oral Pathology", "Operative Dentistry", "Periodontology", "Orthodontics"], "Physiotherapy": ["Anatomy", "Physiology", "Kinesiology", "Exercise Therapy", "Electrotherapy", "Musculoskeletal Physiotherapy", "Neurological Physiotherapy", "Cardiorespiratory Physiotherapy"], "Nutrition and Dietetics": ["Human Nutrition", "Biochemistry", "Food Science", "Clinical Nutrition", "Community Nutrition", "Diet Therapy", "Nutritional Assessment", "Food Service Management"], "Optometry": ["Ocular Anatomy", "Physiology of Vision", "Optics", "Refraction", "Contact Lenses", "Ocular Disease", "Binocular Vision", "Clinical Optometry"], "Medical Imaging (Radiography)": ["Anatomy", "Radiation Physics", "Radiographic Techniques", "Radiation Protection", "Ultrasound", "CT and MRI", "Image Processing", "Patient Care"], "Environmental Health": ["Environmental Microbiology", "Water Supply and Sanitation", "Food Safety", "Occupational Health", "Waste Management", "Epidemiology", "Housing and Health", "Environmental Law"], "Health Information Management": ["Medical Terminology", "Health Records Management", "Health Statistics", "Health Informatics", "Clinical Coding", "Health Law and Ethics", "Database Systems", "Health Services Management"], "Biological Sciences": ["Cell Biology", "Genetics", "Ecology", "Microbiology", "Plant Biology", "Animal Biology", "Biochemistry", "Evolution"], "Biochemistry": ["General Chemistry", "Cell Biology", "Metabolism", "Enzymology", "Molecular Biology", "Biophysical Chemistry", "Immunology", "Clinical Biochemistry"], "Chemistry": ["General Chemistry", "Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry", "Analytical Chemistry", "Spectroscopy", "Environmental Chemistry", "Calculus"], "Physics": ["Mechanics", "Electricity and Magnetism", "Waves and Optics", "Thermal Physics", "Quantum Mechanics", "Mathematical Methods for Physics", "Electronics", "Modern Physics"], "Mathematics": ["Calculus", "Linear Algebra", "Real Analysis", "Abstract Algebra", "Differential Equations", "Numerical Analysis", "Probability", "Complex Analysis"], "Actuarial Science": ["Calculus", "Probability", "Financial Mathematics", "Life Contingencies", "Risk Theory", "Statistics", "Microeconomics", "Corporate Finance"], "Statistics": ["Probability", "Statistical Inference", "Regression Analysis", "Sampling Techniques", "Design of Experiments", "Time Series Analysis", "Multivariate Analysis", "Statistical Computing"], "Environmental Science": ["Ecology", "Environmental Chemistry", "Climate Change", "Natural Resource Management", "Environmental Impact Assessment", "Pollution Control", "GIS and Remote Sensing", "Environmental Policy"], "Food Science and Technology": ["Food Chemistry", "Food Microbiology", "Food Engineering", "Food Analysis", "Food Processing", "Nutrition", "Food Quality Assurance", "Sensory Evaluation"], "Meteorology and Climate Science": ["Atmospheric Physics", "Climatology", "Weather Analysis and Forecasting", "Dynamic Meteorology", "Climate Change", "Remote Sensing", "Hydrometeorology", "Statistics"], "Agriculture": ["Crop Science", "Animal Science", "Soil Science", "Agricultural Economics", "Agronomy", "Farm Management", "Agricultural Engineering"], "Agribusiness": ["Agricultural Economics", "Farm Management", "Agricultural Marketing", "Agribusiness Finance", "Value Chain Analysis", "Agricultural Policy", "Entrepreneurship", "Accounting"], "Animal Science": ["Animal Anatomy and Physiology", "Animal Nutrition", "Animal Breeding", "Poultry Production", "Ruminant Production", "Animal Health", "Meat Science", "Pasture Management"], "Crop Science": ["Crop Physiology", "Plant Breeding", "Crop Protection", "Weed Science", "Horticulture", "Seed Technology", "Soil Fertility", "Agronomy"], "Veterinary Medicine": ["Veterinary Anatomy", "Veterinary Physiology", "Veterinary Pharmacology", "Veterinary Pathology", "Animal Diseases", "Veterinary Surgery", "Parasitology", "Public Health"], "Forestry and Natural Resources": ["Forest Ecology", "Silviculture", "Forest Management", "Wood Science", "Wildlife Management", "Forest Mensuration", "Agroforestry", "Natural Resource Policy"], "Fisheries and Aquaculture": ["Fish Biology", "Aquaculture", "Fisheries Management", "Limnology", "Oceanography", "Fish Nutrition", "Fish Processing", "Aquatic Ecology"], "Business Administration": ["Principles of Management", "Financial Accounting", "Business Mathematics", "Principles of Marketing", "Organisational Behaviour", "Business Law", "Human Resource Management", "Microeconomics"], "Accounting": ["Financial Accounting", "Cost Accounting", "Management Accounting", "Auditing", "Taxation", "Business Law", "Corporate Finance", "Business Statistics"], "Banking and Finance": ["Principles of Banking", "Corporate Finance", "Financial Markets", "Money and Banking", "Credit Management", "Investment Analysis", "Financial Accounting", "Risk Management"], "Marketing": ["Principles of Marketing", "Consumer Behaviour", "Marketing Research", "Digital Marketing", "Sales Management", "Brand Management", "Advertising", "International Marketing"], "Human Resource Management": ["Principles of Management", "Human Resource Management", "Organisational Behaviour", "Labour Law", "Recruitment and Selection", "Compensation Management", "Training and Development", "Industrial Relations"], "Procurement and Supply Chain Management": ["Principles of Procurement", "Supply Chain Management", "Logistics", "Inventory Management", "Public Procurement Law", "Contract Management", "Warehousing", "Operations Management"], "Logistics and Transport": ["Introduction to Logistics", "Transport Economics", "Freight Management", "Supply Chain Management", "Port and Shipping Management", "Fleet Management", "Warehousing", "Transport Planning"], "Entrepreneurship": ["Introduction to Entrepreneurship", "Business Plan Development", "Small Business Management", "Innovation and Creativity", "Financial Accounting", "Marketing for Start-ups", "Business Law", "Venture Finance"], "Insurance and Risk Management": ["Principles of Insurance", "Risk Management", "Life Assurance", "General Insurance", "Insurance Law", "Reinsurance", "Claims Management", "Actuarial Basics"], "Public Administration": ["Introduction to Public Administration", "Public Policy", "Local Government", "Public Finance", "Administrative Law", "Human Resource Management", "Development Administration", "Research Methods"], "Economics": ["Microeconomics", "Macroeconomics", "Mathematics for Economists", "Statistics", "Econometrics", "Development Economics", "Public Finance", "Money and Banking"], "Law": ["Legal Method", "Constitutional Law", "Law of Contract", "Law of Torts", "Criminal Law", "Ghana Legal System", "Land Law", "Equity and Trusts"], "Psychology": ["Introduction to Psychology", "Developmental Psychology", "Social Psychology", "Biological Psychology", "Research Methods", "Statistics for Psychology", "Abnormal Psychology"], "Mass Communication": ["Introduction to Mass Communication", "News Writing and Reporting", "Media Law and Ethics", "Public Relations", "Broadcast Journalism", "Advertising", "Digital Media"], "Political Science": ["Introduction to Political Science", "Ghana Government and Politics", "Comparative Politics", "International Relations", "Political Theory", "Public Policy", "African Politics", "Research Methods"], "Sociology": ["Introduction to Sociology", "Sociological Theory", "Social Research Methods", "Sociology of the Family", "Rural and Urban Sociology", "Social Problems", "Gender Studies", "Statistics for Social Sciences"], "Social Work": ["Introduction to Social Work", "Social Welfare Policy", "Human Behaviour and Social Environment", "Community Development", "Case Work", "Counselling Skills", "Child and Family Welfare", "Field Practicum"], "Geography and Regional Planning": ["Physical Geography", "Human Geography", "Cartography", "GIS and Remote Sensing", "Regional Planning", "Population Studies", "Climatology", "Research Methods"], "Planning (Development/Urban)": ["Introduction to Planning", "Urban Planning", "Rural Development", "Land Use Planning", "Planning Law", "Transport Planning", "GIS for Planners", "Project Planning"], "History": ["History of Ghana", "African History", "World History", "Historiography", "Colonialism and Independence", "Economic History", "History of West Africa", "Research Methods"], "English": ["Introduction to Literature", "English Grammar", "Phonetics and Phonology", "African Literature", "Poetry", "Drama", "The Novel", "Linguistics"], "French": ["French Grammar", "French Oral Expression", "French Literature", "Translation", "Francophone African Literature", "French Phonetics", "Business French", "Civilisation"], "Linguistics": ["Introduction to Linguistics", "Phonetics", "Phonology", "Morphology", "Syntax", "Semantics", "Sociolinguistics", "Ghanaian Languages"], "Ghanaian Languages": ["Akan Language", "Ewe Language", "Ga Language", "Language and Culture", "Oral Literature", "Translation", "Phonology", "Written Literature"], "Religious Studies": ["Introduction to Religion", "Christianity", "Islam", "African Traditional Religion", "Religious Ethics", "Biblical Studies", "Philosophy of Religion", "Religion and Society"], "Philosophy": ["Introduction to Philosophy", "Logic", "Ethics", "Epistemology", "Metaphysics", "African Philosophy", "Political Philosophy", "History of Philosophy"], "Archaeology and Heritage Studies": ["Introduction to Archaeology", "African Prehistory", "Field Methods", "Heritage Management", "Museum Studies", "Material Culture", "Archaeological Science", "History of Ghana"], "Information Studies": ["Introduction to Information Studies", "Cataloguing and Classification", "Records and Archives Management", "Information Retrieval", "Library Management", "Digital Libraries", "Information Literacy", "Research Methods"], "Education": ["Educational Psychology", "Curriculum Studies", "Principles of Teaching", "Assessment in Education", "Educational Technology", "Guidance and Counselling", "Classroom Management"], "Basic Education": ["Child Development", "Methods of Teaching Mathematics", "Methods of Teaching English", "Methods of Teaching Science", "Curriculum Studies", "Assessment in Education", "Classroom Management", "Inclusive Education"], "Early Childhood Education": ["Child Development", "Early Childhood Curriculum", "Play and Learning", "Literacy and Numeracy", "Child Health and Nutrition", "Family and Community", "Assessment of Young Children", "Inclusive Education"], "Science Education": ["Methods of Teaching Science", "Biology", "Chemistry", "Physics", "Educational Psychology", "Assessment in Education", "Laboratory Management", "Curriculum Studies"], "Mathematics Education": ["Methods of Teaching Mathematics", "Calculus", "Algebra", "Geometry", "Statistics", "Educational Psychology", "Assessment in Education", "Curriculum Studies"], "Technical and Vocational Education": ["Technical Drawing", "Workshop Practice", "Methods of Teaching Technical Subjects", "Materials Technology", "Educational Psychology", "Curriculum Studies", "Entrepreneurship", "Assessment in Education"], "Physical Education and Sports": ["Human Anatomy and Physiology", "Sports Psychology", "Methods of Teaching PE", "Exercise Science", "Sports Management", "Athletics", "Games and Sports", "Health Education"], "Special Education": ["Introduction to Special Education", "Inclusive Education", "Sign Language", "Braille", "Learning Disabilities", "Assessment in Special Education", "Guidance and Counselling", "Educational Psychology"], "Home Economics": ["Food and Nutrition", "Clothing and Textiles", "Family Resource Management", "Child Development", "Housing and Interior Decoration", "Methods of Teaching Home Economics", "Catering", "Consumer Education"], "Architecture": ["Architectural Design Studio", "Architectural Drawing", "History of Architecture", "Building Construction", "Building Services", "Structures for Architects", "Environmental Design", "Computer-Aided Design"], "Land Economy": ["Land Economics", "Valuation", "Land Law", "Property Management", "Urban Economics", "Land Administration", "Real Estate Finance", "Building Construction"], "Music": ["Music Theory", "Aural Training", "African Music", "History of Western Music", "Performance", "Composition", "Music Technology", "Ethnomusicology"], "Theatre Arts": ["Introduction to Theatre", "Acting", "Directing", "Playwriting", "Stage Design", "Dance", "African Theatre", "Theatre Management"], "Communication Design": ["Drawing", "Typography", "Visual Communication", "Photography", "Illustration", "Animation", "Branding", "Digital Media Design"], "Publishing Studies": ["Introduction to Publishing", "Editing", "Book Design and Production", "Publishing Management", "Copyright Law", "Digital Publishing", "Marketing in Publishing", "Typography"], "Film and Television Production": ["Introduction to Film", "Scriptwriting", "Cinematography", "Video Editing", "Sound Production", "Directing", "Television Production", "Film Studies"]},CORE=["Communication Skills", "Academic Writing", "Critical Thinking and Logic", "African Studies", "Introduction to Computing"],PROG_ICON={"Computer Science": "", "Information Technology": "", "Computer Engineering": "", "Cybersecurity": "", "Data Science and Analytics": "", "Information Systems": "", "Electrical Engineering": "", "Mechanical Engineering": "", "Civil Engineering": "", "Chemical Engineering": "", "Petroleum Engineering": "", "Mining Engineering": "", "Geological Engineering": "", "Geomatic Engineering": "", "Biomedical Engineering": "", "Mechatronics Engineering": "", "Aerospace Engineering": "", "Materials Engineering": "", "Telecommunication Engineering": "", "Renewable Energy Engineering": "", "Agricultural Engineering": "", "Automotive Engineering": "", "Electrical/Electronic Engineering (HND)": "", "Mechanical Engineering (HND)": "", "Welding and Fabrication": "", "Refrigeration and Air Conditioning": "", "Building Technology": "", "Construction Technology and Management": "", "Quantity Surveying": "", "Estate Management": "", "Interior Design and Upholstery": "", "Wood Technology": "", "Food Technology": "", "Hospitality Management": "", "Tourism, Leisure and Events Management": "", "Fashion Design and Textiles": "", "Industrial Art": "", "Graphic Design": "", "Printing Technology": "", "Secretaryship and Management Studies": "", "Statistics and Finance": "", "Medical Laboratory Technology": "", "Pharmacy Technology": "", "Medicine": "", "Nursing": "", "Midwifery": "", "Pharmacy": "", "Physician Assistantship": "", "Medical Laboratory Science": "", "Public Health": "", "Dentistry": "", "Physiotherapy": "", "Nutrition and Dietetics": "", "Optometry": "", "Medical Imaging (Radiography)": "", "Environmental Health": "", "Health Information Management": "", "Biological Sciences": "", "Biochemistry": "", "Chemistry": "", "Physics": "", "Mathematics": "", "Actuarial Science": "", "Statistics": "", "Environmental Science": "", "Food Science and Technology": "", "Meteorology and Climate Science": "", "Agriculture": "", "Agribusiness": "", "Animal Science": "", "Crop Science": "", "Veterinary Medicine": "", "Forestry and Natural Resources": "", "Fisheries and Aquaculture": "", "Business Administration": "", "Accounting": "", "Banking and Finance": "", "Marketing": "", "Human Resource Management": "", "Procurement and Supply Chain Management": "", "Logistics and Transport": "", "Entrepreneurship": "", "Insurance and Risk Management": "", "Public Administration": "", "Economics": "", "Law": "", "Psychology": "", "Mass Communication": "", "Political Science": "", "Sociology": "", "Social Work": "", "Geography and Regional Planning": "", "Planning (Development/Urban)": "", "History": "", "English": "", "French": "", "Linguistics": "", "Ghanaian Languages": "", "Religious Studies": "", "Philosophy": "", "Archaeology and Heritage Studies": "", "Information Studies": "", "Education": "", "Basic Education": "", "Early Childhood Education": "", "Science Education": "", "Mathematics Education": "", "Technical and Vocational Education": "", "Physical Education and Sports": "", "Special Education": "", "Home Economics": "", "Architecture": "", "Land Economy": "", "Music": "", "Theatre Arts": "", "Communication Design": "", "Publishing Studies": "", "Film and Television Production": ""},PROG_GROUPS=[["Computing & IT", ["Computer Science", "Information Technology", "Computer Engineering", "Cybersecurity", "Data Science and Analytics", "Information Systems"]], ["Engineering", ["Electrical Engineering", "Mechanical Engineering", "Civil Engineering", "Chemical Engineering", "Petroleum Engineering", "Mining Engineering", "Geological Engineering", "Geomatic Engineering", "Biomedical Engineering", "Mechatronics Engineering", "Aerospace Engineering", "Materials Engineering", "Telecommunication Engineering", "Renewable Energy Engineering", "Agricultural Engineering"]], ["Technical & Applied (BTech / HND)", ["Automotive Engineering", "Electrical/Electronic Engineering (HND)", "Mechanical Engineering (HND)", "Welding and Fabrication", "Refrigeration and Air Conditioning", "Building Technology", "Construction Technology and Management", "Quantity Surveying", "Estate Management", "Interior Design and Upholstery", "Wood Technology", "Food Technology", "Hospitality Management", "Tourism, Leisure and Events Management", "Fashion Design and Textiles", "Industrial Art", "Graphic Design", "Printing Technology", "Secretaryship and Management Studies", "Statistics and Finance", "Medical Laboratory Technology", "Pharmacy Technology"]], ["Health Sciences", ["Medicine", "Nursing", "Midwifery", "Pharmacy", "Physician Assistantship", "Medical Laboratory Science", "Public Health", "Dentistry", "Physiotherapy", "Nutrition and Dietetics", "Optometry", "Medical Imaging (Radiography)", "Environmental Health", "Health Information Management"]], ["Sciences", ["Biological Sciences", "Biochemistry", "Chemistry", "Physics", "Mathematics", "Actuarial Science", "Statistics", "Environmental Science", "Food Science and Technology", "Meteorology and Climate Science"]], ["Agriculture & Natural Resources", ["Agriculture", "Agribusiness", "Animal Science", "Crop Science", "Veterinary Medicine", "Forestry and Natural Resources", "Fisheries and Aquaculture"]], ["Business & Management", ["Business Administration", "Accounting", "Banking and Finance", "Marketing", "Human Resource Management", "Procurement and Supply Chain Management", "Logistics and Transport", "Entrepreneurship", "Insurance and Risk Management", "Public Administration"]], ["Humanities & Social Sciences", ["Economics", "Law", "Psychology", "Mass Communication", "Political Science", "Sociology", "Social Work", "Geography and Regional Planning", "Planning (Development/Urban)", "History", "English", "French", "Linguistics", "Ghanaian Languages", "Religious Studies", "Philosophy", "Archaeology and Heritage Studies", "Information Studies"]], ["Education", ["Education", "Basic Education", "Early Childhood Education", "Science Education", "Mathematics Education", "Technical and Vocational Education", "Physical Education and Sports", "Special Education", "Home Economics"]], ["Arts & Built Environment", ["Architecture", "Land Economy", "Music", "Theatre Arts", "Communication Design", "Publishing Studies", "Film and Television Production"]]];

/* Qur'an verses for quiet time (Muslim students): English translation by M. H. Shakir (public domain, text from Tanzil.net) with the original Arabic (Uthmani script, from The Noble Qur'an Encyclopedia via quran-json). */
const QURAN=[["Ash-Sharh 94:5", "Surely with difficulty is ease.", "فَإِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرًا"], ["Ash-Sharh 94:6", "With difficulty is surely ease.", "إِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرٗا"], ["Al-Baqara 2:153", "O you who believe! seek assistance through patience and prayer; surely Allah is with the patient.", "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱسۡتَعِينُواْ بِٱلصَّبۡرِ وَٱلصَّلَوٰةِۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّـٰبِرِينَ"], ["Taa-Haa 20:114", "Supremely exalted is therefore Allah, the King, the Truth, and do not make haste with the Quran before its revelation is made complete to you and say: O my Lord! increase me in knowledge.", "فَتَعَٰلَى ٱللَّهُ ٱلۡمَلِكُ ٱلۡحَقُّۗ وَلَا تَعۡجَلۡ بِٱلۡقُرۡءَانِ مِن قَبۡلِ أَن يُقۡضَىٰٓ إِلَيۡكَ وَحۡيُهُۥۖ وَقُل رَّبِّ زِدۡنِي عِلۡمٗا"], ["Ar-Ra'd 13:28", "Those who believe and whose hearts are set at rest by the remembrance of Allah; now surely by Allah's remembrance are the hearts set at rest.", "ٱلَّذِينَ ءَامَنُواْ وَتَطۡمَئِنُّ قُلُوبُهُم بِذِكۡرِ ٱللَّهِۗ أَلَا بِذِكۡرِ ٱللَّهِ تَطۡمَئِنُّ ٱلۡقُلُوبُ"], ["At-Talaaq 65:3", "And give him sustenance from whence he thinks not; and whoever trusts in Allah, He is sufficient for him; surely Allah attains His purpose; Allah indeed has appointed a measure for everything.", "وَيَرۡزُقۡهُ مِنۡ حَيۡثُ لَا يَحۡتَسِبُۚ وَمَن يَتَوَكَّلۡ عَلَى ٱللَّهِ فَهُوَ حَسۡبُهُۥٓۚ إِنَّ ٱللَّهَ بَٰلِغُ أَمۡرِهِۦۚ قَدۡ جَعَلَ ٱللَّهُ لِكُلِّ شَيۡءٖ قَدۡرٗا"], ["Az-Zumar 39:53", "Say: O my servants! who have acted extravagantly against their own souls, do not despair of the mercy of Allah; surely Allah forgives the faults altogether; surely He is the Forgiving the Merciful.", "۞قُلۡ يَٰعِبَادِيَ ٱلَّذِينَ أَسۡرَفُواْ عَلَىٰٓ أَنفُسِهِمۡ لَا تَقۡنَطُواْ مِن رَّحۡمَةِ ٱللَّهِۚ إِنَّ ٱللَّهَ يَغۡفِرُ ٱلذُّنُوبَ جَمِيعًاۚ إِنَّهُۥ هُوَ ٱلۡغَفُورُ ٱلرَّحِيمُ"], ["Aal-i-Imraan 3:139", "And be not infirm, and be not grieving, and you shall have the upper hand if you are believers.", "وَلَا تَهِنُواْ وَلَا تَحۡزَنُواْ وَأَنتُمُ ٱلۡأَعۡلَوۡنَ إِن كُنتُم مُّؤۡمِنِينَ"], ["Al-Baqara 2:186", "And when My servants ask you concerning Me, then surely I am very near; I answer the prayer of the suppliant when he calls on Me, so they should answer My call and believe in Me that they may walk in the right way.", "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌۖ أُجِيبُ دَعۡوَةَ ٱلدَّاعِ إِذَا دَعَانِۖ فَلۡيَسۡتَجِيبُواْ لِي وَلۡيُؤۡمِنُواْ بِي لَعَلَّهُمۡ يَرۡشُدُونَ"], ["Al-Anfaal 8:46", "And obey Allah and His Apostle and do not quarrel for then you will be weak in hearts and your power will depart, and be patient; surely Allah is with the patient.", "وَأَطِيعُواْ ٱللَّهَ وَرَسُولَهُۥ وَلَا تَنَٰزَعُواْ فَتَفۡشَلُواْ وَتَذۡهَبَ رِيحُكُمۡۖ وَٱصۡبِرُوٓاْۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّـٰبِرِينَ"], ["Al-Ankaboot 29:69", "And (as for) those who strive hard for Us, We will most certainly guide them in Our ways; and Allah is most surely with the doers of good.", "وَٱلَّذِينَ جَٰهَدُواْ فِينَا لَنَهۡدِيَنَّهُمۡ سُبُلَنَاۚ وَإِنَّ ٱللَّهَ لَمَعَ ٱلۡمُحۡسِنِينَ"], ["Al-Mujaadila 58:11", "O you who believe! when it is said to you, Make room in (your) assemblies, then make ample room, Allah will give you ample, and when it is said: Rise up, then rise up. Allah will exalt those of you who believe, and those who are given knowledge, in high degrees; and Allah is Aware of what you do.", "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓاْ إِذَا قِيلَ لَكُمۡ تَفَسَّحُواْ فِي ٱلۡمَجَٰلِسِ فَٱفۡسَحُواْ يَفۡسَحِ ٱللَّهُ لَكُمۡۖ وَإِذَا قِيلَ ٱنشُزُواْ فَٱنشُزُواْ يَرۡفَعِ ٱللَّهُ ٱلَّذِينَ ءَامَنُواْ مِنكُمۡ وَٱلَّذِينَ أُوتُواْ ٱلۡعِلۡمَ دَرَجَٰتٖۚ وَٱللَّهُ بِمَا تَعۡمَلُونَ خَبِيرٞ"], ["Al-Alaq 96:1", "Read in the name of your Lord Who created.", "ٱقۡرَأۡ بِٱسۡمِ رَبِّكَ ٱلَّذِي خَلَقَ"], ["Al-Alaq 96:4", "Who taught (to write) with the pen", "ٱلَّذِي عَلَّمَ بِٱلۡقَلَمِ"], ["Ad-Dhuhaa 93:3", "Your Lord has not forsaken you, nor has He become displeased,", "مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ"], ["Ad-Dhuhaa 93:5", "And soon will your Lord give you so that you shall be well pleased.", "وَلَسَوۡفَ يُعۡطِيكَ رَبُّكَ فَتَرۡضَىٰٓ"], ["Ash-Sharh 94:7", "So when you are free, nominate.", "فَإِذَا فَرَغۡتَ فَٱنصَبۡ"], ["Ash-Sharh 94:8", "And make your Lord your exclusive object.", "وَإِلَىٰ رَبِّكَ فَٱرۡغَب"], ["Al-Baqara 2:45", "And seek assistance through patience and prayer, and most surely it is a hard thing except for the humble ones,", "وَٱسۡتَعِينُواْ بِٱلصَّبۡرِ وَٱلصَّلَوٰةِۚ وَإِنَّهَا لَكَبِيرَةٌ إِلَّا عَلَى ٱلۡخَٰشِعِينَ"], ["Aal-i-Imraan 3:200", "O you who believe! be patient and excel in patience and remain steadfast, and be careful of (your duty to) Allah, that you may be successful.", "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱصۡبِرُواْ وَصَابِرُواْ وَرَابِطُواْ وَٱتَّقُواْ ٱللَّهَ لَعَلَّكُمۡ تُفۡلِحُونَ"], ["An-Nahl 16:97", "Whoever does good whether male or female and he is a believer, We will most certainly make him live a happy life, and We will most certainly give them their reward for the best of what they did.", "مَنۡ عَمِلَ صَٰلِحٗا مِّن ذَكَرٍ أَوۡ أُنثَىٰ وَهُوَ مُؤۡمِنٞ فَلَنُحۡيِيَنَّهُۥ حَيَوٰةٗ طَيِّبَةٗۖ وَلَنَجۡزِيَنَّهُمۡ أَجۡرَهُم بِأَحۡسَنِ مَا كَانُواْ يَعۡمَلُونَ"], ["Al-Israa 17:80", "And say: My Lord! make me to enter a goodly entering, and cause me to go forth a goodly going forth, and grant me from near Thee power to assist (me).", "وَقُل رَّبِّ أَدۡخِلۡنِي مُدۡخَلَ صِدۡقٖ وَأَخۡرِجۡنِي مُخۡرَجَ صِدۡقٖ وَٱجۡعَل لِّي مِن لَّدُنكَ سُلۡطَٰنٗا نَّصِيرٗا"], ["Taa-Haa 20:25", "He said: O my Lord! Expand my breast for me,", "قَالَ رَبِّ ٱشۡرَحۡ لِي صَدۡرِي"], ["Taa-Haa 20:26", "And make my affair easy to me,", "وَيَسِّرۡ لِيٓ أَمۡرِي"], ["Taa-Haa 20:27", "And loose the knot from my tongue,", "وَٱحۡلُلۡ عُقۡدَةٗ مِّن لِّسَانِي"], ["Taa-Haa 20:28", "(That) they may understand my word;", "يَفۡقَهُواْ قَوۡلِي"], ["Al-Anbiyaa 21:87", "And Yunus, when he went away in wrath, so he thought that We would not straiten him, so he called out among afflictions: There is no god but Thou, glory be to Thee; surely I am of those who make themselves to suffer loss.", "وَذَا ٱلنُّونِ إِذ ذَّهَبَ مُغَٰضِبٗا فَظَنَّ أَن لَّن نَّقۡدِرَ عَلَيۡهِ فَنَادَىٰ فِي ٱلظُّلُمَٰتِ أَن لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبۡحَٰنَكَ إِنِّي كُنتُ مِنَ ٱلظَّـٰلِمِينَ"], ["Al-Ghaafir 40:60", "And your Lord says: Call upon Me, I will answer you; surely those who are too proud for My service shall soon enter hell abased.", "وَقَالَ رَبُّكُمُ ٱدۡعُونِيٓ أَسۡتَجِبۡ لَكُمۡۚ إِنَّ ٱلَّذِينَ يَسۡتَكۡبِرُونَ عَنۡ عِبَادَتِي سَيَدۡخُلُونَ جَهَنَّمَ دَاخِرِينَ"], ["Fussilat 41:30", "(As for) those who say: Our Lord is Allah, then continue in the right way, the angels descend upon them, saying: Fear not, nor be grieved, and receive good news of the garden which you were promised.", "إِنَّ ٱلَّذِينَ قَالُواْ رَبُّنَا ٱللَّهُ ثُمَّ ٱسۡتَقَٰمُواْ تَتَنَزَّلُ عَلَيۡهِمُ ٱلۡمَلَـٰٓئِكَةُ أَلَّا تَخَافُواْ وَلَا تَحۡزَنُواْ وَأَبۡشِرُواْ بِٱلۡجَنَّةِ ٱلَّتِي كُنتُمۡ تُوعَدُونَ"], ["Muhammad 47:7", "O you who believe! if you help (the cause of) Allah, He will help you and make firm your feet.", "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓاْ إِن تَنصُرُواْ ٱللَّهَ يَنصُرۡكُمۡ وَيُثَبِّتۡ أَقۡدَامَكُمۡ"], ["Qaaf 50:16", "And certainly We created man, and We know what his mind suggests to him, and We are nearer to him than his life-vein.", "وَلَقَدۡ خَلَقۡنَا ٱلۡإِنسَٰنَ وَنَعۡلَمُ مَا تُوَسۡوِسُ بِهِۦ نَفۡسُهُۥۖ وَنَحۡنُ أَقۡرَبُ إِلَيۡهِ مِنۡ حَبۡلِ ٱلۡوَرِيدِ"], ["Al-Hadid 57:4", "He it is who created the heavens and the earth in six periods, and He is firm in power; He knows that which goes deep down into the earth and that which comes forth out of it, and that which comes down from the heaven and that which goes up into it, and He is with you wherever you are; and Allah sees what you do.", "هُوَ ٱلَّذِي خَلَقَ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضَ فِي سِتَّةِ أَيَّامٖ ثُمَّ ٱسۡتَوَىٰ عَلَى ٱلۡعَرۡشِۖ يَعۡلَمُ مَا يَلِجُ فِي ٱلۡأَرۡضِ وَمَا يَخۡرُجُ مِنۡهَا وَمَا يَنزِلُ مِنَ ٱلسَّمَآءِ وَمَا يَعۡرُجُ فِيهَاۖ وَهُوَ مَعَكُمۡ أَيۡنَ مَا كُنتُمۡۚ وَٱللَّهُ بِمَا تَعۡمَلُونَ بَصِيرٞ"], ["At-Taghaabun 64:11", "No affliction comes about but by Allah's permission; and whoever believes in Allah, He guides aright his heart; and Allah is Cognizant of all things.", "مَآ أَصَابَ مِن مُّصِيبَةٍ إِلَّا بِإِذۡنِ ٱللَّهِۗ وَمَن يُؤۡمِنۢ بِٱللَّهِ يَهۡدِ قَلۡبَهُۥۚ وَٱللَّهُ بِكُلِّ شَيۡءٍ عَلِيمٞ"], ["At-Talaaq 65:7", "Let him who has abundance spend out of his abundance and whoever has his means of subsistence straitened to him, let him spend out of that which Allah has given him; Allah does not lay on any soul a burden except to the extent to which He has granted it; Allah brings about ease after difficulty.", "لِيُنفِقۡ ذُو سَعَةٖ مِّن سَعَتِهِۦۖ وَمَن قُدِرَ عَلَيۡهِ رِزۡقُهُۥ فَلۡيُنفِقۡ مِمَّآ ءَاتَىٰهُ ٱللَّهُۚ لَا يُكَلِّفُ ٱللَّهُ نَفۡسًا إِلَّا مَآ ءَاتَىٰهَاۚ سَيَجۡعَلُ ٱللَّهُ بَعۡدَ عُسۡرٖ يُسۡرٗا"], ["Al-Mulk 67:2", "Who created death and life that He may try you-- which of you is best in deeds; and He is the Mighty, the Forgiving,", "ٱلَّذِي خَلَقَ ٱلۡمَوۡتَ وَٱلۡحَيَوٰةَ لِيَبۡلُوَكُمۡ أَيُّكُمۡ أَحۡسَنُ عَمَلٗاۚ وَهُوَ ٱلۡعَزِيزُ ٱلۡغَفُورُ"], ["Al-Asr 103:1", "I swear by the time,", "وَٱلۡعَصۡرِ"], ["Al-Asr 103:2", "Most surely man is in loss,", "إِنَّ ٱلۡإِنسَٰنَ لَفِي خُسۡرٍ"], ["Al-Asr 103:3", "Except those who believe and do good, and enjoin on each other truth, and enjoin on each other patience.", "إِلَّا ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ وَتَوَاصَوۡاْ بِٱلۡحَقِّ وَتَوَاصَوۡاْ بِٱلصَّبۡرِ"], ["Al-Baqara 2:155", "And We will most certainly try you with somewhat of fear and hunger and loss of property and lives and fruits; and give good news to the patient,", "وَلَنَبۡلُوَنَّكُم بِشَيۡءٖ مِّنَ ٱلۡخَوۡفِ وَٱلۡجُوعِ وَنَقۡصٖ مِّنَ ٱلۡأَمۡوَٰلِ وَٱلۡأَنفُسِ وَٱلثَّمَرَٰتِۗ وَبَشِّرِ ٱلصَّـٰبِرِينَ"], ["Al-Baqara 2:156", "Who, when a misfortune befalls them, say: Surely we are Allah's and to Him we shall surely return.", "ٱلَّذِينَ إِذَآ أَصَٰبَتۡهُم مُّصِيبَةٞ قَالُوٓاْ إِنَّا لِلَّهِ وَإِنَّآ إِلَيۡهِ رَٰجِعُونَ"], ["Al-Baqara 2:157", "Those are they on whom are blessings and mercy from their Lord, and those are the followers of the right course.", "أُوْلَـٰٓئِكَ عَلَيۡهِمۡ صَلَوَٰتٞ مِّن رَّبِّهِمۡ وَرَحۡمَةٞۖ وَأُوْلَـٰٓئِكَ هُمُ ٱلۡمُهۡتَدُونَ"], ["Aal-i-Imraan 3:173", "Those to whom the people said: Surely men have gathered against you, therefore fear them, but this increased their faith, and they said: Allah is sufficient for us and most excellent is the Protector.", "ٱلَّذِينَ قَالَ لَهُمُ ٱلنَّاسُ إِنَّ ٱلنَّاسَ قَدۡ جَمَعُواْ لَكُمۡ فَٱخۡشَوۡهُمۡ فَزَادَهُمۡ إِيمَٰنٗا وَقَالُواْ حَسۡبُنَا ٱللَّهُ وَنِعۡمَ ٱلۡوَكِيلُ"], ["At-Tawba 9:51", "Say: Nothing will afflict us save what Allah has ordained for us; He is our Patron; and on Allah let the believers rely.", "قُل لَّن يُصِيبَنَآ إِلَّا مَا كَتَبَ ٱللَّهُ لَنَا هُوَ مَوۡلَىٰنَاۚ وَعَلَى ٱللَّهِ فَلۡيَتَوَكَّلِ ٱلۡمُؤۡمِنُونَ"], ["Hud 11:115", "And be patient, for surely Allah does not waste the reward of the good-doers.", "وَٱصۡبِرۡ فَإِنَّ ٱللَّهَ لَا يُضِيعُ أَجۡرَ ٱلۡمُحۡسِنِينَ"], ["Yusuf 12:87", "O my sons! Go and inquire respecting Yusuf and his brother, and despair not of Allah's mercy; surely none despairs of Allah's mercy except the unbelieving people.", "يَٰبَنِيَّ ٱذۡهَبُواْ فَتَحَسَّسُواْ مِن يُوسُفَ وَأَخِيهِ وَلَا تَاْيۡـَٔسُواْ مِن رَّوۡحِ ٱللَّهِۖ إِنَّهُۥ لَا يَاْيۡـَٔسُ مِن رَّوۡحِ ٱللَّهِ إِلَّا ٱلۡقَوۡمُ ٱلۡكَٰفِرُونَ"], ["Ibrahim 14:7", "And when your Lord made it known: If you are grateful, I would certainly give to you more, and if you are ungrateful, My chastisement is truly severe.", "وَإِذۡ تَأَذَّنَ رَبُّكُمۡ لَئِن شَكَرۡتُمۡ لَأَزِيدَنَّكُمۡۖ وَلَئِن كَفَرۡتُمۡ إِنَّ عَذَابِي لَشَدِيدٞ"], ["An-Nahl 16:128", "Surely Allah is with those who guard (against evil) and those who do good (to others).", "إِنَّ ٱللَّهَ مَعَ ٱلَّذِينَ ٱتَّقَواْ وَّٱلَّذِينَ هُم مُّحۡسِنُونَ"], ["Al-Furqaan 25:63", "And the servants of the Beneficent Allah are they who walk on the earth in humbleness, and when the ignorant address them, they say: Peace.", "وَعِبَادُ ٱلرَّحۡمَٰنِ ٱلَّذِينَ يَمۡشُونَ عَلَى ٱلۡأَرۡضِ هَوۡنٗا وَإِذَا خَاطَبَهُمُ ٱلۡجَٰهِلُونَ قَالُواْ سَلَٰمٗا"], ["Luqman 31:17", "O my son! keep up prayer and enjoin the good and forbid the evil, and bear patiently that which befalls you; surely these acts require courage;", "يَٰبُنَيَّ أَقِمِ ٱلصَّلَوٰةَ وَأۡمُرۡ بِٱلۡمَعۡرُوفِ وَٱنۡهَ عَنِ ٱلۡمُنكَرِ وَٱصۡبِرۡ عَلَىٰ مَآ أَصَابَكَۖ إِنَّ ذَٰلِكَ مِنۡ عَزۡمِ ٱلۡأُمُورِ"], ["Al-Ahzaab 33:3", "And rely on Allah; and Allah is sufficient for a Protector.", "وَتَوَكَّلۡ عَلَى ٱللَّهِۚ وَكَفَىٰ بِٱللَّهِ وَكِيلٗا"], ["Faatir 35:2", "Whatever Allah grants to men of (His) mercy, there is none to withhold it, and what He withholds there is none to send it forth after that, and He is the Mighty, the Wise", "مَّا يَفۡتَحِ ٱللَّهُ لِلنَّاسِ مِن رَّحۡمَةٖ فَلَا مُمۡسِكَ لَهَاۖ وَمَا يُمۡسِكۡ فَلَا مُرۡسِلَ لَهُۥ مِنۢ بَعۡدِهِۦۚ وَهُوَ ٱلۡعَزِيزُ ٱلۡحَكِيمُ"], ["Az-Zumar 39:10", "Say: O my servants who believe! be careful of (your duty to) your Lord; for those who do good in this world is good, and Allah's earth is spacious; only the patient will be paid back their reward in full without measure.", "قُلۡ يَٰعِبَادِ ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ رَبَّكُمۡۚ لِلَّذِينَ أَحۡسَنُواْ فِي هَٰذِهِ ٱلدُّنۡيَا حَسَنَةٞۗ وَأَرۡضُ ٱللَّهِ وَٰسِعَةٌۗ إِنَّمَا يُوَفَّى ٱلصَّـٰبِرُونَ أَجۡرَهُم بِغَيۡرِ حِسَابٖ"], ["Al-Hujuraat 49:13", "O you men! surely We have created you of a male and a female, and made you tribes and families that you may know each other; surely the most honorable of you with Allah is the one among you most careful (of his duty); surely Allah is Knowing, Aware.", "يَـٰٓأَيُّهَا ٱلنَّاسُ إِنَّا خَلَقۡنَٰكُم مِّن ذَكَرٖ وَأُنثَىٰ وَجَعَلۡنَٰكُمۡ شُعُوبٗا وَقَبَآئِلَ لِتَعَارَفُوٓاْۚ إِنَّ أَكۡرَمَكُمۡ عِندَ ٱللَّهِ أَتۡقَىٰكُمۡۚ إِنَّ ٱللَّهَ عَلِيمٌ خَبِيرٞ"], ["Al-Baqara 2:216", "Fighting is enjoined on you, and it is an object of dislike to you; and it may be that you dislike a thing while it is good for you, and it may be that you love a thing while it is evil for you, and Allah knows, while you do not know.", "كُتِبَ عَلَيۡكُمُ ٱلۡقِتَالُ وَهُوَ كُرۡهٞ لَّكُمۡۖ وَعَسَىٰٓ أَن تَكۡرَهُواْ شَيۡـٔٗا وَهُوَ خَيۡرٞ لَّكُمۡۖ وَعَسَىٰٓ أَن تُحِبُّواْ شَيۡـٔٗا وَهُوَ شَرّٞ لَّكُمۡۚ وَٱللَّهُ يَعۡلَمُ وَأَنتُمۡ لَا تَعۡلَمُونَ"], ["An-Nisaa 4:28", "Allah desires that He should make light your burdens, and man is created weak.", "يُرِيدُ ٱللَّهُ أَن يُخَفِّفَ عَنكُمۡۚ وَخُلِقَ ٱلۡإِنسَٰنُ ضَعِيفٗا"], ["Al-A'raaf 7:56", "And do not make mischief in the earth after its reformation, and call on Him fearing and hoping; surely the mercy of Allah is nigh to those who do good (to others).", "وَلَا تُفۡسِدُواْ فِي ٱلۡأَرۡضِ بَعۡدَ إِصۡلَٰحِهَا وَٱدۡعُوهُ خَوۡفٗا وَطَمَعًاۚ إِنَّ رَحۡمَتَ ٱللَّهِ قَرِيبٞ مِّنَ ٱلۡمُحۡسِنِينَ"], ["Yunus 10:62", "Now surely the friends of Allah-- they shall have no fear nor shall they grieve.", "أَلَآ إِنَّ أَوۡلِيَآءَ ٱللَّهِ لَا خَوۡفٌ عَلَيۡهِمۡ وَلَا هُمۡ يَحۡزَنُونَ"], ["Al-Baqara 2:269", "He grants wisdom to whom He pleases, and whoever is granted wisdom, he indeed is given a great good and none but men of understanding mind.", "يُؤۡتِي ٱلۡحِكۡمَةَ مَن يَشَآءُۚ وَمَن يُؤۡتَ ٱلۡحِكۡمَةَ فَقَدۡ أُوتِيَ خَيۡرٗا كَثِيرٗاۗ وَمَا يَذَّكَّرُ إِلَّآ أُوْلُواْ ٱلۡأَلۡبَٰبِ"], ["Az-Zumar 39:9", "What! he who is obedient during hours of the night, prostrating himself and standing, takes care of the hereafter and hopes for the mercy of his Lord! Say: Are those who know and those who do not know alike? Only the men of understanding are mindful.", "أَمَّنۡ هُوَ قَٰنِتٌ ءَانَآءَ ٱلَّيۡلِ سَاجِدٗا وَقَآئِمٗا يَحۡذَرُ ٱلۡأٓخِرَةَ وَيَرۡجُواْ رَحۡمَةَ رَبِّهِۦۗ قُلۡ هَلۡ يَسۡتَوِي ٱلَّذِينَ يَعۡلَمُونَ وَٱلَّذِينَ لَا يَعۡلَمُونَۗ إِنَّمَا يَتَذَكَّرُ أُوْلُواْ ٱلۡأَلۡبَٰبِ"], ["Taa-Haa 20:2", "We have not revealed the Quran to you that you may be unsuccessful.", "مَآ أَنزَلۡنَا عَلَيۡكَ ٱلۡقُرۡءَانَ لِتَشۡقَىٰٓ"], ["Al-Baqara 2:152", "Therefore remember Me, I will remember you, and be thankful to Me, and do not be ungrateful to Me.", "فَٱذۡكُرُونِيٓ أَذۡكُرۡكُمۡ وَٱشۡكُرُواْ لِي وَلَا تَكۡفُرُونِ"], ["Al-Baqara 2:201", "And there are some among them who say: Our Lord! grant us good in this world and good in the hereafter, and save us from the chastisement of the fire.", "وَمِنۡهُم مَّن يَقُولُ رَبَّنَآ ءَاتِنَا فِي ٱلدُّنۡيَا حَسَنَةٗ وَفِي ٱلۡأٓخِرَةِ حَسَنَةٗ وَقِنَا عَذَابَ ٱلنَّارِ"], ["Al-Baqara 2:214", "Or do you think that you would enter the garden while yet the state of those who have passed away before you has not come upon you; distress and affliction befell them and they were shaken violently, so that the Apostle and those who believed with him said: When will the help of Allah come? Now surely the help of Allah is nigh!", "أَمۡ حَسِبۡتُمۡ أَن تَدۡخُلُواْ ٱلۡجَنَّةَ وَلَمَّا يَأۡتِكُم مَّثَلُ ٱلَّذِينَ خَلَوۡاْ مِن قَبۡلِكُمۖ مَّسَّتۡهُمُ ٱلۡبَأۡسَآءُ وَٱلضَّرَّآءُ وَزُلۡزِلُواْ حَتَّىٰ يَقُولَ ٱلرَّسُولُ وَٱلَّذِينَ ءَامَنُواْ مَعَهُۥ مَتَىٰ نَصۡرُ ٱللَّهِۗ أَلَآ إِنَّ نَصۡرَ ٱللَّهِ قَرِيبٞ"], ["Aal-i-Imraan 3:8", "Our Lord! make not our hearts to deviate after Thou hast guided us aright, and grant us from Thee mercy; surely Thou art the most liberal Giver.", "رَبَّنَا لَا تُزِغۡ قُلُوبَنَا بَعۡدَ إِذۡ هَدَيۡتَنَا وَهَبۡ لَنَا مِن لَّدُنكَ رَحۡمَةًۚ إِنَّكَ أَنتَ ٱلۡوَهَّابُ"], ["Aal-i-Imraan 3:92", "By no means shall you attain to righteousness until you spend (benevolently) out of what you love; and whatever thing you spend, Allah surely knows it.", "لَن تَنَالُواْ ٱلۡبِرَّ حَتَّىٰ تُنفِقُواْ مِمَّا تُحِبُّونَۚ وَمَا تُنفِقُواْ مِن شَيۡءٖ فَإِنَّ ٱللَّهَ بِهِۦ عَلِيمٞ"], ["An-Nisaa 4:110", "And whoever does evil or acts unjustly to his soul, then asks forgiveness of Allah, he shall find Allah Forgiving, Merciful.", "وَمَن يَعۡمَلۡ سُوٓءًا أَوۡ يَظۡلِمۡ نَفۡسَهُۥ ثُمَّ يَسۡتَغۡفِرِ ٱللَّهَ يَجِدِ ٱللَّهَ غَفُورٗا رَّحِيمٗا"], ["Al-An'aam 6:54", "And when those who believe in Our communications come to you, say: Peace be on you, your Lord has ordained mercy on Himself, (so) that if any one of you does evil in ignorance, then turns after that and acts aright, then He is Forgiving, Merciful.", "وَإِذَا جَآءَكَ ٱلَّذِينَ يُؤۡمِنُونَ بِـَٔايَٰتِنَا فَقُلۡ سَلَٰمٌ عَلَيۡكُمۡۖ كَتَبَ رَبُّكُمۡ عَلَىٰ نَفۡسِهِ ٱلرَّحۡمَةَ أَنَّهُۥ مَنۡ عَمِلَ مِنكُمۡ سُوٓءَۢا بِجَهَٰلَةٖ ثُمَّ تَابَ مِنۢ بَعۡدِهِۦ وَأَصۡلَحَ فَأَنَّهُۥ غَفُورٞ رَّحِيمٞ"], ["Al-A'raaf 7:199", "Take to forgiveness and enjoin good and turn aside from the ignorant.", "خُذِ ٱلۡعَفۡوَ وَأۡمُرۡ بِٱلۡعُرۡفِ وَأَعۡرِضۡ عَنِ ٱلۡجَٰهِلِينَ"], ["Al-Anfaal 8:2", "Those only are believers whose hearts become full of fear when Allah is mentioned, and when His communications are recited to them they increase them in faith, and in their Lord do they trust.", "إِنَّمَا ٱلۡمُؤۡمِنُونَ ٱلَّذِينَ إِذَا ذُكِرَ ٱللَّهُ وَجِلَتۡ قُلُوبُهُمۡ وَإِذَا تُلِيَتۡ عَلَيۡهِمۡ ءَايَٰتُهُۥ زَادَتۡهُمۡ إِيمَٰنٗا وَعَلَىٰ رَبِّهِمۡ يَتَوَكَّلُونَ"], ["Yusuf 12:64", "He said: I cannot trust in you with respect to him, except as I trusted in you with respect to his brother before; but Allah is the best Keeper, and He is the most Merciful of the merciful ones.", "قَالَ هَلۡ ءَامَنُكُمۡ عَلَيۡهِ إِلَّا كَمَآ أَمِنتُكُمۡ عَلَىٰٓ أَخِيهِ مِن قَبۡلُ فَٱللَّهُ خَيۡرٌ حَٰفِظٗاۖ وَهُوَ أَرۡحَمُ ٱلرَّـٰحِمِينَ"], ["Al-Hijr 15:49", "Inform My servants that I am the Forgiving, the Merciful,", "۞نَبِّئۡ عِبَادِيٓ أَنِّيٓ أَنَا ٱلۡغَفُورُ ٱلرَّحِيمُ"], ["An-Nahl 16:90", "Surely Allah enjoins the doing of justice and the doing of good (to others) and the giving to the kindred, and He forbids indecency and evil and rebellion; He admonishes you that you may be mindful.", "۞إِنَّ ٱللَّهَ يَأۡمُرُ بِٱلۡعَدۡلِ وَٱلۡإِحۡسَٰنِ وَإِيتَآيِٕ ذِي ٱلۡقُرۡبَىٰ وَيَنۡهَىٰ عَنِ ٱلۡفَحۡشَآءِ وَٱلۡمُنكَرِ وَٱلۡبَغۡيِۚ يَعِظُكُمۡ لَعَلَّكُمۡ تَذَكَّرُونَ"], ["Al-Israa 17:23", "And your Lord has commanded that you shall not serve (any) but Him, and goodness to your parents. If either or both of them reach old age with you, say not to them (so much as) \"Ugh\" nor chide them, and speak to them a generous word.", "۞وَقَضَىٰ رَبُّكَ أَلَّا تَعۡبُدُوٓاْ إِلَّآ إِيَّاهُ وَبِٱلۡوَٰلِدَيۡنِ إِحۡسَٰنًاۚ إِمَّا يَبۡلُغَنَّ عِندَكَ ٱلۡكِبَرَ أَحَدُهُمَآ أَوۡ كِلَاهُمَا فَلَا تَقُل لَّهُمَآ أُفّٖ وَلَا تَنۡهَرۡهُمَا وَقُل لَّهُمَا قَوۡلٗا كَرِيمٗا"], ["Al-Israa 17:24", "And make yourself submissively gentle to them with compassion, and say: O my Lord! have compassion on them, as they brought me up (when I was) little.", "وَٱخۡفِضۡ لَهُمَا جَنَاحَ ٱلذُّلِّ مِنَ ٱلرَّحۡمَةِ وَقُل رَّبِّ ٱرۡحَمۡهُمَا كَمَا رَبَّيَانِي صَغِيرٗا"], ["Al-Kahf 18:10", "When the youths sought refuge in the cave, they said: Our Lord! grant us mercy from Thee, and provide for us a right course in our affair.", "إِذۡ أَوَى ٱلۡفِتۡيَةُ إِلَى ٱلۡكَهۡفِ فَقَالُواْ رَبَّنَآ ءَاتِنَا مِن لَّدُنكَ رَحۡمَةٗ وَهَيِّئۡ لَنَا مِنۡ أَمۡرِنَا رَشَدٗا"], ["Al-Kahf 18:46", "Wealth and children are an adornment of the life of this world; and the ever-abiding, the good works, are better with your Lord in reward and better in expectation.", "ٱلۡمَالُ وَٱلۡبَنُونَ زِينَةُ ٱلۡحَيَوٰةِ ٱلدُّنۡيَاۖ وَٱلۡبَٰقِيَٰتُ ٱلصَّـٰلِحَٰتُ خَيۡرٌ عِندَ رَبِّكَ ثَوَابٗا وَخَيۡرٌ أَمَلٗا"], ["Maryam 19:96", "Surely (as for) those who believe and do good deeds for them will Allah bring about love.", "إِنَّ ٱلَّذِينَ ءَامَنُواْ وَعَمِلُواْ ٱلصَّـٰلِحَٰتِ سَيَجۡعَلُ لَهُمُ ٱلرَّحۡمَٰنُ وُدّٗا"], ["Al-Muminoon 23:1", "Successful indeed are the believers,", "قَدۡ أَفۡلَحَ ٱلۡمُؤۡمِنُونَ"], ["Al-Furqaan 25:74", "And they who say: O our Lord! grant us in our wives and our offspring the joy of our eyes, and make us guides to those who guard (against evil).", "وَٱلَّذِينَ يَقُولُونَ رَبَّنَا هَبۡ لَنَا مِنۡ أَزۡوَٰجِنَا وَذُرِّيَّـٰتِنَا قُرَّةَ أَعۡيُنٖ وَٱجۡعَلۡنَا لِلۡمُتَّقِينَ إِمَامًا"], ["Al-Qasas 28:24", "So he watered (their sheep) for them, then went back to the shade and said: My Lord! surely I stand in need of whatever good Thou mayest send down to me.", "فَسَقَىٰ لَهُمَا ثُمَّ تَوَلَّىٰٓ إِلَى ٱلظِّلِّ فَقَالَ رَبِّ إِنِّي لِمَآ أَنزَلۡتَ إِلَيَّ مِنۡ خَيۡرٖ فَقِيرٞ"], ["Al-Ankaboot 29:45", "Recite that which has been revealed to you of the Book and keep up prayer; surely prayer keeps (one) away from indecency and evil, and certainly the remembrance of Allah is the greatest, and Allah knows what you do.", "ٱتۡلُ مَآ أُوحِيَ إِلَيۡكَ مِنَ ٱلۡكِتَٰبِ وَأَقِمِ ٱلصَّلَوٰةَۖ إِنَّ ٱلصَّلَوٰةَ تَنۡهَىٰ عَنِ ٱلۡفَحۡشَآءِ وَٱلۡمُنكَرِۗ وَلَذِكۡرُ ٱللَّهِ أَكۡبَرُۗ وَٱللَّهُ يَعۡلَمُ مَا تَصۡنَعُونَ"], ["Ar-Room 30:21", "And one of His signs is that He created mates for you from yourselves that you may find rest in them, and He put between you love and compassion; most surely there are signs in this for a people who reflect.", "وَمِنۡ ءَايَٰتِهِۦٓ أَنۡ خَلَقَ لَكُم مِّنۡ أَنفُسِكُمۡ أَزۡوَٰجٗا لِّتَسۡكُنُوٓاْ إِلَيۡهَا وَجَعَلَ بَيۡنَكُم مَّوَدَّةٗ وَرَحۡمَةًۚ إِنَّ فِي ذَٰلِكَ لَأٓيَٰتٖ لِّقَوۡمٖ يَتَفَكَّرُونَ"], ["Luqman 31:18", "And do not turn your face away from people in contempt, nor go about in the land exulting overmuch; surely Allah does not love any self-conceited boaster;", "وَلَا تُصَعِّرۡ خَدَّكَ لِلنَّاسِ وَلَا تَمۡشِ فِي ٱلۡأَرۡضِ مَرَحًاۖ إِنَّ ٱللَّهَ لَا يُحِبُّ كُلَّ مُخۡتَالٖ فَخُورٖ"], ["Luqman 31:19", "And pursue the right course in your going about and lower your voice; surely the most hateful of voices is braying of the asses.", "وَٱقۡصِدۡ فِي مَشۡيِكَ وَٱغۡضُضۡ مِن صَوۡتِكَۚ إِنَّ أَنكَرَ ٱلۡأَصۡوَٰتِ لَصَوۡتُ ٱلۡحَمِيرِ"], ["Al-Ahzaab 33:41", "O you who believe! remember Allah, remembering frequently,", "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱذۡكُرُواْ ٱللَّهَ ذِكۡرٗا كَثِيرٗا"], ["Al-Ahzaab 33:70", "O you who believe! be careful of (your duty to) Allah and speak the right word,", "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ ٱللَّهَ وَقُولُواْ قَوۡلٗا سَدِيدٗا"], ["Faatir 35:29", "Surely they who recite the Book of Allah and keep up prayer and spend out of what We have given them secretly and openly, hope for a gain which will not perish.", "إِنَّ ٱلَّذِينَ يَتۡلُونَ كِتَٰبَ ٱللَّهِ وَأَقَامُواْ ٱلصَّلَوٰةَ وَأَنفَقُواْ مِمَّا رَزَقۡنَٰهُمۡ سِرّٗا وَعَلَانِيَةٗ يَرۡجُونَ تِجَٰرَةٗ لَّن تَبُورَ"], ["Az-Zumar 39:73", "And those who are careful of (their duty to) their Lord shall be conveyed to the garden in companies; until when they come to it, and its doors shall be opened, and the keepers of it shall say to them: Peace be on you, you shall be happy; therefore enter it to abide.", "وَسِيقَ ٱلَّذِينَ ٱتَّقَوۡاْ رَبَّهُمۡ إِلَى ٱلۡجَنَّةِ زُمَرًاۖ حَتَّىٰٓ إِذَا جَآءُوهَا وَفُتِحَتۡ أَبۡوَٰبُهَا وَقَالَ لَهُمۡ خَزَنَتُهَا سَلَٰمٌ عَلَيۡكُمۡ طِبۡتُمۡ فَٱدۡخُلُوهَا خَٰلِدِينَ"], ["Al-Ghaafir 40:44", "So you shall remember what I say to you, and I entrust my affair to Allah, Surely Allah sees the servants.", "فَسَتَذۡكُرُونَ مَآ أَقُولُ لَكُمۡۚ وَأُفَوِّضُ أَمۡرِيٓ إِلَى ٱللَّهِۚ إِنَّ ٱللَّهَ بَصِيرُۢ بِٱلۡعِبَادِ"], ["Ash-Shura 42:19", "Allah is Benignant to His servants; He gives sustenance to whom He pleases, and He is the Strong, the Mighty.", "ٱللَّهُ لَطِيفُۢ بِعِبَادِهِۦ يَرۡزُقُ مَن يَشَآءُۖ وَهُوَ ٱلۡقَوِيُّ ٱلۡعَزِيزُ"], ["Ash-Shura 42:43", "And whoever is patient and forgiving, these most surely are actions due to courage.", "وَلَمَن صَبَرَ وَغَفَرَ إِنَّ ذَٰلِكَ لَمِنۡ عَزۡمِ ٱلۡأُمُورِ"], ["Al-Ahqaf 46:13", "Surely those who say, Our Lord is Allah, then they continue on the right way, they shall have no fear nor shall they grieve.", "إِنَّ ٱلَّذِينَ قَالُواْ رَبُّنَا ٱللَّهُ ثُمَّ ٱسۡتَقَٰمُواْ فَلَا خَوۡفٌ عَلَيۡهِمۡ وَلَا هُمۡ يَحۡزَنُونَ"], ["Al-Fath 48:4", "He it is Who sent down tranquillity into the hearts of the believers that they might have more of faith added to their faith-- and Allah's are the hosts of the heavens and the earth, and Allah is Knowing, Wise--", "هُوَ ٱلَّذِيٓ أَنزَلَ ٱلسَّكِينَةَ فِي قُلُوبِ ٱلۡمُؤۡمِنِينَ لِيَزۡدَادُوٓاْ إِيمَٰنٗا مَّعَ إِيمَٰنِهِمۡۗ وَلِلَّهِ جُنُودُ ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِۚ وَكَانَ ٱللَّهُ عَلِيمًا حَكِيمٗا"], ["Adh-Dhaariyat 51:56", "And I have not created the jinn and the men except that they should serve Me.", "وَمَا خَلَقۡتُ ٱلۡجِنَّ وَٱلۡإِنسَ إِلَّا لِيَعۡبُدُونِ"], ["Ar-Rahmaan 55:60", "Is the reward of goodness aught but goodness?", "هَلۡ جَزَآءُ ٱلۡإِحۡسَٰنِ إِلَّا ٱلۡإِحۡسَٰنُ"], ["Al-Hadid 57:23", "So that you may not grieve for what has escaped you, nor be exultant at what He has given you; and Allah does not love any arrogant boaster:", "لِّكَيۡلَا تَأۡسَوۡاْ عَلَىٰ مَا فَاتَكُمۡ وَلَا تَفۡرَحُواْ بِمَآ ءَاتَىٰكُمۡۗ وَٱللَّهُ لَا يُحِبُّ كُلَّ مُخۡتَالٖ فَخُورٍ"], ["Al-Hashr 59:18", "O you who believe! be careful of (your duty to) Allah, and let every soul consider what it has sent on for the morrow, and be careful of (your duty to) Allah; surely Allah is Aware of what you do.", "يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱتَّقُواْ ٱللَّهَ وَلۡتَنظُرۡ نَفۡسٞ مَّا قَدَّمَتۡ لِغَدٖۖ وَٱتَّقُواْ ٱللَّهَۚ إِنَّ ٱللَّهَ خَبِيرُۢ بِمَا تَعۡمَلُونَ"], ["As-Saff 61:13", "And yet another (blessing) that you love: help from Allah and a victory near at hand; and give good news to the believers.", "وَأُخۡرَىٰ تُحِبُّونَهَاۖ نَصۡرٞ مِّنَ ٱللَّهِ وَفَتۡحٞ قَرِيبٞۗ وَبَشِّرِ ٱلۡمُؤۡمِنِينَ"], ["Al-Jumu'a 62:10", "But when the prayer is ended, then disperse abroad in the land and seek of Allah's grace, and remember Allah much, that you may be successful.", "فَإِذَا قُضِيَتِ ٱلصَّلَوٰةُ فَٱنتَشِرُواْ فِي ٱلۡأَرۡضِ وَٱبۡتَغُواْ مِن فَضۡلِ ٱللَّهِ وَٱذۡكُرُواْ ٱللَّهَ كَثِيرٗا لَّعَلَّكُمۡ تُفۡلِحُونَ"], ["Al-Ma'aarij 70:5", "Therefore endure with a goodly patience.", "فَٱصۡبِرۡ صَبۡرٗا جَمِيلًا"], ["Al-Muzzammil 73:8", "And remember the name of your Lord and devote yourself to Him with (exclusive) devotion.", "وَٱذۡكُرِ ٱسۡمَ رَبِّكَ وَتَبَتَّلۡ إِلَيۡهِ تَبۡتِيلٗا"], ["Al-Insaan 76:9", "We only feed you for Allah's sake; we desire from you neither reward nor thanks:", "إِنَّمَا نُطۡعِمُكُمۡ لِوَجۡهِ ٱللَّهِ لَا نُرِيدُ مِنكُمۡ جَزَآءٗ وَلَا شُكُورًا"], ["Al-Inshiqaaq 84:6", "O man! surely you must strive (to attain) to your Lord, a hard striving until you meet Him.", "يَـٰٓأَيُّهَا ٱلۡإِنسَٰنُ إِنَّكَ كَادِحٌ إِلَىٰ رَبِّكَ كَدۡحٗا فَمُلَٰقِيهِ"], ["Al-A'laa 87:14", "He indeed shall be successful who purifies himself,", "قَدۡ أَفۡلَحَ مَن تَزَكَّىٰ"], ["Al-A'laa 87:15", "And magnifies the name of his Lord and prays.", "وَذَكَرَ ٱسۡمَ رَبِّهِۦ فَصَلَّىٰ"], ["Al-Fajr 89:27", "O soul that art at rest!", "يَـٰٓأَيَّتُهَا ٱلنَّفۡسُ ٱلۡمُطۡمَئِنَّةُ"], ["Al-Fajr 89:28", "Return to your Lord, well-pleased (with him), well-pleasing (Him),", "ٱرۡجِعِيٓ إِلَىٰ رَبِّكِ رَاضِيَةٗ مَّرۡضِيَّةٗ"], ["Al-Fajr 89:29", "So enter among My servants,", "فَٱدۡخُلِي فِي عِبَٰدِي"], ["Al-Fajr 89:30", "And enter into My garden.", "وَٱدۡخُلِي جَنَّتِي"], ["Al-Lail 92:5", "Then as for him who gives away and guards (against evil),", "فَأَمَّا مَنۡ أَعۡطَىٰ وَٱتَّقَىٰ"], ["Al-Lail 92:6", "And accepts the best,", "وَصَدَّقَ بِٱلۡحُسۡنَىٰ"], ["Al-Lail 92:7", "We will facilitate for him the easy end.", "فَسَنُيَسِّرُهُۥ لِلۡيُسۡرَىٰ"], ["Ad-Dhuhaa 93:4", "And surely what comes after is better for you than that which has gone before.", "وَلَلۡأٓخِرَةُ خَيۡرٞ لَّكَ مِنَ ٱلۡأُولَىٰ"], ["Ad-Dhuhaa 93:7", "And find you lost (that is, unrecognized by men) and guide (them to you)?", "وَوَجَدَكَ ضَآلّٗا فَهَدَىٰ"], ["Ad-Dhuhaa 93:8", "And find you in want and make you to be free from want?", "وَوَجَدَكَ عَآئِلٗا فَأَغۡنَىٰ"], ["At-Tin 95:4", "Certainly We created man in the best make.", "لَقَدۡ خَلَقۡنَا ٱلۡإِنسَٰنَ فِيٓ أَحۡسَنِ تَقۡوِيمٖ"], ["Al-Qadr 97:3", "The grand night is better than a thousand months.", "لَيۡلَةُ ٱلۡقَدۡرِ خَيۡرٞ مِّنۡ أَلۡفِ شَهۡرٖ"], ["Az-Zalzala 99:7", "So. he who has done an atom's weight of good shall see it", "فَمَن يَعۡمَلۡ مِثۡقَالَ ذَرَّةٍ خَيۡرٗا يَرَهُۥ"], ["An-Nasr 110:3", "Then celebrate the praise of your Lord, and ask His forgiveness; surely He is oft-returning (to mercy).", "فَسَبِّحۡ بِحَمۡدِ رَبِّكَ وَٱسۡتَغۡفِرۡهُۚ إِنَّهُۥ كَانَ تَوَّابَۢا"], ["Al-Ikhlaas 112:1", "Say: He, Allah, is One.", "قُلۡ هُوَ ٱللَّهُ أَحَدٌ"], ["Al-Falaq 113:1", "Say: I seek refuge in the Lord of the dawn,", "قُلۡ أَعُوذُ بِرَبِّ ٱلۡفَلَقِ"], ["Al-Faatiha 1:5", "Thee do we serve and Thee do we beseech for help.", "إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ"], ["Al-Faatiha 1:6", "Keep us on the right path.", "ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ"]];

/* =====================================================================
   StudyFlow for iPhone (web app). Saves everything on the phone.
   ===================================================================== */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const hm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
/* Times on screen use the 12-hour clock (3:10 PM). hm() stays for time inputs and saved data. */
const t12=m=>{m=((Math.round(m)%1440)+1440)%1440;const h=Math.floor(m/60),mm=m%60;return (h%12||12)+':'+pad(mm)+' '+(h<12?'AM':'PM')};
const t12s=x=>{const p=String(x||'').split(':');return p.length<2?String(x||''):t12(+p[0]*60+(+p[1]))};
const toM=t=>{const [h,m]=String(t).split(':').map(Number);return h*60+(m||0)};
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],DAYL=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const dIdx=d=>(d.getDay()+6)%7;                       // Monday = 0
const todayStr=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const IOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;

/* ---------- saved data ---------- */
const KEY='studyflow.v1';
const FRESH=()=>({v:1,savedVids:[],introSeen:false,name:null,setupDone:false,subs:[],classes:[],tasks:[],mastery:{},xp:0,days:[],done:{},
  hours:{wd:[16*60+30,21*60],we:[10*60,17*60]},mode:'clay',dm:1,calm:false,sessLen:45,
  qt:{on:false,set:false,time:'06:00',favs:[],streak:0,last:null},tourDone:false,installSeen:false});
let D;try{D=Object.assign(FRESH(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){D=FRESH()}
// A style that no longer exists (e.g. "clean" saved by the short-lived Dec 2026 redesign) goes back to the default look.
if(!STYLES.some(x=>x[0]===D.mode))D.mode='clay';
// Names are letters only: no emojis. Letter-shaped emojis become the letter (⭕ → O, ❌ → X); other emojis are removed.
const NAME_SWAP={'⭕':'O','🅾':'O','⚪':'O','🔴':'O','❌':'X','✖':'X','❎':'X','✗':'X','✘':'X','🅰':'A','🅱':'B','ℹ':'i','Ⓜ':'M','🅿':'P'};
function cleanName(v){return String(v||'').replace(/[\u2B55\u274C\u2716\u274E\u2717\u2718\u2139\u24C2\u26AA]|\u{1F17E}|\u{1F534}|\u{1F170}|\u{1F171}|\u{1F17F}/gu,m=>NAME_SWAP[m]||'')
 .replace(/\p{Extended_Pictographic}|\p{Emoji_Modifier}|\uFE0F|\u200D|\p{Regional_Indicator}/gu,'').replace(/[^\p{L}\p{M}\p{N} .'’-]/gu,'').replace(/\s+/g,' ').trim().slice(0,24)}
if(D.name&&cleanName(D.name)!==D.name)D.name=cleanName(D.name)||null;
let WIPING=false;
/* Chats are kept in IndexedDB (see _chats.js), not in this localStorage blob: with Donxy's drawings they can grow past
   the ~5 MB localStorage allows on iPhone. Until the stored chats have loaded, the blob keeps whatever chats it had. */
let CHS={ready:false,idb:false,db:null,sig:null,warned:false};
function save(){if(WIPING)return;let s;
  try{s=JSON.stringify(CHS.ready&&CHS.idb?Object.assign({},D,{chats:undefined}):D)}catch(e){return}
  try{localStorage.setItem(KEY,s)}catch(e){storageFull(e)}
  if(typeof chatsSave==='function')chatsSave()}
/** The phone's storage is full: say so once, and point to the fixes (never fail silently). */
function storageFull(e){console.warn('StudyFlow storage',e);if(CHS.warned)return;CHS.warned=true;
  try{notify('Storage is full','Your latest changes may not be saved. Delete old chats in Donxy › History, or save a backup file in Me › Your data and privacy.')}catch(x){}}
/* ask the browser to keep our data (helps on iPhone) */
try{navigator.storage?.persist?.()}catch(e){}

/* ---------- screen state (not saved) ---------- */
if(D.adult===true&&!D.level)D.level='uni';
const st={stage:D.setupDone?'app':(D.name?'setup':(D.introSeen?'welcome':'intro')),ob:0,obDir:'fr',dmode:null,chat:[],typing:false,tab:'home',sstep:0,day:dIdx(new Date()),ptab:'time',
  scat:'shs',prog:null,ttDays:[0],focus:null,learnF:'All'};
// iPhone in Safari, not set up yet: show the 2-minute setup video first (setup should happen in the Home Screen app,
// because iPhone keeps Safari's data and the Home Screen app's data apart).
if(IOS&&!STANDALONE&&!D.setupDone&&!D.howtoSeen)st.stage='iosstart';
const view=$('#view'),dock=$('#dock');

// Clay 3D (Steel Glass): purple colours written in page code get the same steel mapping as the stylesheet (clay_palette.py).
function CLC(h){if(D.mode!=='clay'&&D.mode!=='glass'&&D.mode!=='pop')return h;const gl=D.mode==='glass',pop=D.mode==='pop';const r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),L=(mx+mn)/2,d=mx-mn;if(!d)return h;const S=L>.5?d/(2-mx-mn):d/(mx+mn);
 let H=mx===r?((g-b)/d+(g<b?6:0)):mx===g?(b-r)/d+2:(r-g)/d+4;H*=60;if(S<.1||H<235||H>345)return h;
 let nh,nL,nS;if(pop){ // Playful Pop: violets -> Pop blue, pinks -> Pop pink (same as the build-time map)
  if(H<300){nh=224;if(L>=.82){nL=L;nS=Math.min(1,S*.7)}else if(L>.28){nL=.62+(L-.5)*.25;nS=.96}else{nL=L;nS=Math.min(.9,S)}}
  else{nh=330;if(L>=.85){nL=L;nS=S*.7}else{nL=.71+(L-.55)*.2;nS=1}}nL=Math.max(0,Math.min(1,nL));nS=Math.max(0,Math.min(1,nS))}
 else if(gl){if(H<300){nh=162;if(L>=.8){nL=L;nS=S*.5}else if(L>.3){nL=.16+(L-.3)*.55;nS=Math.min(.72,S*.8)}else{nL=L*.8;nS=S*.8}}
  else{nh=210;if(L>=.8){nL=L;nS=S*.55}else{nL=Math.min(.55,.2+Math.max(0,L-.3)*.6);nS=Math.min(.68,S*.75)}}}
 else if(H<300){nh=214;if(L>=.8){nL=L;nS=S*.42}else if(L>.3){nL=L*.82;nS=Math.min(.62,S*.56)}else{nL=L*1.05;nS=S*.75}}
 else{nh=226;if(L>=.8){nL=L;nS=S*.45}else{nL=Math.min(.78,L*1.02);nS=Math.min(.6,S*.6)}}
 const q=nL<.5?nL*(1+nS):nL+nS-nL*nS,pp=2*nL-q,t=x=>{x=(x+1)%1;return x<1/6?pp+(q-pp)*6*x:x<.5?q:x<2/3?pp+(q-pp)*(2/3-x)*6:pp},hh=nh/360;
 return '#'+[t(hh+1/3),t(hh),t(hh-1/3)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase()}
/* ---------- subject colours ---------- */
const PAL=[['#DCD2FF','#5B3FD1'],['#CFE6FF','#1D63B8'],['#FFDFC6','#B4541A'],['#C8F4E1','#15805A'],['#FFD3E5','#B02A5E'],['#FFF0B8','#8A6A00'],['#D6F0FF','#0E7490'],['#EAD9FF','#7E22CE']];
// Course colours. In Clay 3D (Steel Glass) the two purple ones become steel blue and teal, so icons match the palette.
const PAL_CLAY={0:['#DCE6F3','#2E5288'],7:['#D3F1EE','#137A72']},PAL_GLASS={0:['#D2F0E6','#0B6A57'],7:['#D8E8F8','#1D5F96']},PAL_POP={0:['#DCE6FF','#2F5BD8'],7:['#FFE0EF','#B8336A']};
const col=s=>{const i=Math.max(0,D.subs.indexOf(s))%PAL.length;return D.mode==='clay'&&PAL_CLAY[i]||D.mode==='glass'&&PAL_GLASS[i]||D.mode==='pop'&&PAL_POP[i]||PAL[i]};
const abbr=s=>s.replace(/[^A-Za-z ]/g,'').split(' ').filter(Boolean).map(w=>w[0]).join('').slice(0,2).toUpperCase()||'S';
const sico=s=>`<span class="sico" style="background:${col(s)[0]};color:${col(s)[1]};font-size:12px;font-weight:800">${esc(abbr(s))}</span>`;
const mast=s=>D.mastery[s]??0;
// Progress history: a daily snapshot of every course's mastery (kept 120 days) and running stats per course.
function mSnap(){const k=todayStr();D.mhist=D.mhist||{};D.mhist[k]=Object.fromEntries(D.subs.map(n=>[n,mast(n)]));const ks=Object.keys(D.mhist).sort();while(ks.length>120)delete D.mhist[ks.shift()]}
function mLog(sub,add){D.mstat=D.mstat||{};const m=D.mstat[sub]=D.mstat[sub]||{ses:0,min:0,qT:0,qR:0,last:0};for(const k in add)m[k]=(m[k]||0)+add[k];m.last=Date.now();mSnap()}
// Mastery of a course on each of the last n days (carrying the last known value forward).
function mSeries(sub,n=7,off=0){const h=D.mhist||{},ks=Object.keys(h).sort(),out=[];let last=null;
 for(let i=n-1+off;i>=off;i--){const d=new Date();d.setDate(d.getDate()-i);const k=todayStr(d);const prev=ks.filter(x=>x<=k).pop();
  let v=prev?(sub?h[prev][sub]:avgOf(h[prev])):null;if(i===0)v=sub?mast(sub):Math.round(D.subs.reduce((a,x)=>a+mast(x),0)/Math.max(1,D.subs.length));
  if(v==null)v=last??(off?(ks.length?0:0):0);last=v;out.push({d,v})}return out}
const avgOf=o=>{const v=Object.values(o||{});return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):0};
// Mastery starts at 0% and builds up. Older copies started at 50%, so those scores move down once.
function mastFix(){if(D.mv!==2){for(const k in D.mastery)D.mastery[k]=Math.max(0,D.mastery[k]-50);D.mv=2;save()}}
mastFix();
/* Mastery moves with every rated focus session and every quiz question Donxy marks. */
const RES_LINE=/^\s*\**\s*RESULT\s*:\s*(right|wrong)\s*\|?\s*(.*?)\**\s*$/i;
function quizMastery(r,course){const c=(course||'').trim().toLowerCase();
  const sub=D.subs.find(x=>x.toLowerCase()===c)||D.subs.find(x=>c&&(x.toLowerCase().includes(c)||c.includes(x.toLowerCase())));
  if(!sub)return;const up=/right/i.test(r);D.mastery[sub]=Math.max(0,Math.min(100,mast(sub)+(up?5:-2)));mLog(sub,{qT:1,qR:up?1:0});save();
  notify(up?'Correct · '+sub+' mastery up':'Keep going','Your '+sub+' mastery is now '+D.mastery[sub]+'%.')}

/* =====================================================================
   SMART PLAN: study sessions fitted into free time, weaker subjects first
   ===================================================================== */
// Study hours for each day (Mon=0 … Sun=6), or null when the student keeps that day free.
// Sundays start after church for Christians; Friday's Jumu'ah prayer is kept free for Muslims.
function hoursDays(){if(!Array.isArray(D.hours.days)||D.hours.days.length!==7)D.hours.days=[0,1,2,3,4,5,6].map(d=>d<5?D.hours.wd.slice():d===5?D.hours.we.slice():(D.faith==='christian'?[14*60,20*60]:D.hours.we.slice()));return D.hours.days}
const hoursOf=d=>hoursDays()[d];
// Muslim prayer times (Accra; Muslim World League angles, Shafi'i Asr), worked out for the date, so study and prep never sit on salah.
function salahTimes(date){const lat=5.6037*Math.PI/180,lng=-0.187,R=Math.PI/180,dt=date||new Date();
  const jd=Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate())/864e5+2440587.5-2451545,g=(357.529+0.98560028*jd)*R,q=280.459+0.98564736*jd,L=(q+1.915*Math.sin(g)+0.020*Math.sin(2*g))*R,e=(23.439-0.00000036*jd)*R;
  const dec=Math.asin(Math.sin(e)*Math.sin(L)),ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/R/15,eqt=q/15-((ra%24)+24)%24,eq=((eqt+12)%24+24)%24-12;
  const noon=12-lng/15-eq,T=a=>Math.acos((Math.sin(a)-Math.sin(dec)*Math.sin(lat))/(Math.cos(dec)*Math.cos(lat)))/R/15;
  const asrA=Math.atan(1/(1+Math.tan(Math.abs(lat-dec)))),m=h=>Math.round(h*60);
  return {fajr:m(noon-T(-18*R)),dhuhr:m(noon)+2,asr:m(noon+T(asrA)),maghrib:m(noon+T(-0.833*R))+2,isha:m(noon+T(-17*R))}}
const SALAH_N={fajr:'Fajr',dhuhr:'Dhuhr',asr:'Asr',maghrib:'Maghrib',isha:'Isha'};
function prayerBusy(d,date){if(D.faith!=='muslim'||D.salah==='none')return [];const out=[];
  if(d===4)out.push([12*60+15,14*60]);   // Friday: Jumu'ah
  if((D.salah||'all')==='all'){const dt=date||(()=>{const x=new Date();x.setDate(x.getDate()+((d-dIdx(x))+7)%7);return x})(),t=salahTimes(dt);
    Object.entries(t).forEach(([k,v])=>{if(!(d===4&&k==='dhuhr'))out.push([v-5,v+25])})}
  return out}
function freeSlots(d){
  const h=hoursOf(d);if(!h)return [];const [a,b]=h;
  const busy=[...D.classes.filter(c=>c.d===d).map(c=>[toM(c.s)-10,toM(c.e)+10]),...prayerBusy(d)].sort((x,y)=>x[0]-y[0]);
  const out=[];let cur=a;
  for(const [s,e] of busy){if(s>cur)out.push([cur,Math.min(s,b)]);cur=Math.max(cur,e);if(cur>=b)break}
  if(cur<b)out.push([cur,b]);
  return out.filter(([s,e])=>e-s>=30);
}
// Today's plan is kept as it was this morning, so finishing a session doesn't reshuffle the rest of the day.
function planDay(d){
  const ds=todayStrOf(d),t=todayStr();
  if(ds<=t&&D.snapV===4&&D.snap?.[ds])return D.snap[ds];
  const p=planFresh(d);
  if(ds===t){D.snap={[t]:p};D.snapV=4;save()}
  return p;
}
const replan=()=>{D.snap={}};
// Class prep: right after the day's personal study, 30 minutes for each course taught tomorrow,
// so students go to class ready to answer questions on last week's lesson.
const prepTom=d=>[...new Map(classesOn((d+1)%7).map(c=>[c.sub,c])).values()].slice(0,3);
function prepFor(d){return planFresh(d).filter(x=>x.p)}
function planFresh(d){
  if(!D.subs.length)return [];
  // weaker subjects appear more often
  const pool=[];D.subs.slice().sort((x,y)=>mast(x)-mast(y)).forEach(s=>{const w=1+Math.round((100-mast(s))/40);for(let i=0;i<w;i++)pool.push(s)});
  if(!hoursOf(d))return [];
  const tom=prepTom(d),[,b]=hoursOf(d),len=D.sessLen,busy=[...classesOn(d).map(c=>[toM(c.s)-10,toM(c.e)+10]),...prayerBusy(d)];
  // Try the full plan; if the prep can't fit after it, drop one study session and try again.
  for(let max=(d<5?3:4);max>=0;max--){const out=[];let k=d*2;
    for(const [s,e] of freeSlots(d)){let t=s;
      while(t+Math.min(len,30)<=e&&out.length<max){const m=Math.min(len,e-t);
        // A different course each session: a course comes back on the same day only when every course already has a turn.
        const used=out.map(x=>x.sub),fresh=pool.filter(x=>!used.includes(x)),from=fresh.length?fresh:pool.filter(x=>x!==used[used.length-1]),list=from.length?from:pool;
        const sub=list[k%list.length];out.push({s:t,m,sub});k++;t+=m+15}
      if(out.length>=max)break}
    if(!tom.length)return out;
    let t=out.length?out[out.length-1].s+out[out.length-1].m+10:(freeSlots(d)[0]||[b])[0];const prep=[];
    for(const c of tom){let ok=false;while(t+30<=b){const cl=busy.find(([x,y])=>t<y&&t+30>x);if(cl){t=cl[1];continue}prep.push({s:t,m:30,sub:c.sub,p:1,at:c.s});t+=40;ok=true;break}if(!ok)break}
    if(prep.length===tom.length||max===0)return [...out,...prep];
  }
  return [];
}
const classesOn=d=>D.classes.filter(c=>c.d===d).sort((a,b)=>toM(a.s)-toM(b.s));
function nextSession(){
  const now=new Date(),d=dIdx(now),m=now.getHours()*60+now.getMinutes(),key=todayStr();
  const s=planDay(d).find(x=>x.s+x.m>m&&!D.done[key+'|'+x.s]);
  return s?{...s,day:d,today:true}:null;
}

/* =====================================================================
   PROGRESS: XP, levels, streaks, badges
   ===================================================================== */
const level=()=>1+Math.floor(D.xp/300);
function streak(){let n=0;const d=new Date();if(!D.days.includes(todayStr(d)))d.setDate(d.getDate()-1);
  while(D.days.includes(todayStr(d))){n++;d.setDate(d.getDate()-1)}return n}
function markStudied(){const t=todayStr();if(!D.days.includes(t)){D.days.push(t);D.days=D.days.slice(-400)}}

/* =====================================================================
   SMALL UI HELPERS
   ===================================================================== */
function notify(t,b){const n=$('#notif');if(!n)return;$('#nt').textContent=t;$('#nb').textContent=b||'';n.classList.add('show');clearTimeout(notify.h);notify.h=setTimeout(()=>$('#notif').classList.remove('show'),3600)}
// Every sheet has a Back button beside its title (tapping outside still closes it too).
function sheetBody(html){const bk=`<button class="ibtn shbk" data-act="shback" aria-label="Back">${ic('back',18)}</button>`,m=html.match(/^\s*<b class="shtt"([^>]*)>([\s\S]*?)<\/b>/);
 return '<div class="grab"></div>'+(m?`<div class="shhd">${bk}<b class="shtt"${m[1]}>${m[2]}</b></div>`+html.slice(m[0].length):`<div class="shhd">${bk}</div>`+html)}
function sheet(html){$('#sheetBody').innerHTML=sheetBody(html);$('#sheet').classList.add('show')}
function closeSheet(){if($('#sheet').classList.contains('lock'))return;if(st.meSheet==='av'&&!pfCommit())return;$('#sheet').classList.remove('show');st.meSheet=null}
function confetti(){const c=$('#confetti');c.innerHTML=Array.from({length:50},(_,i)=>`<i style="left:${Math.random()*100}%;background:${['#C9B8FF','#FFD3B8','#B8F0DC','#BFE3FF','#6A4BE3'][i%5]};animation-delay:${Math.random()*.5}s"></i>`).join('');setTimeout(()=>c.innerHTML='',2700)}
const darkMQ=matchMedia('(prefers-color-scheme: dark)');
function applyLook(){const sc=$('#screen');if(D.mode==='clay'||D.mode==='glass')delete sc.dataset.style;else sc.dataset.style=D.mode;
  if(D.mode==='glass')sc.dataset.skin='glass';else delete sc.dataset.skin;
  const dk=D.dm===2||(D.dm===0&&darkMQ.matches);sc.classList.toggle('dk',dk&&D.mode!=='neon');sc.classList.toggle('calm',!!D.calm);
  const bg=getComputedStyle(sc).getPropertyValue('--bg').trim();document.querySelector('meta[name=theme-color]').content=bg||'#F5F2FC'}
darkMQ.addEventListener?.('change',()=>{applyLook()});

/* =====================================================================
   SPLASH (luxury intro, same as the Android app)
   ===================================================================== */
const SPL_DD={"cap":"M2 16 32 4l30 12-30 12z M14 21v12c0 4 8 8 18 8s18-4 18-8V21 M58 18v14 M55 32h6l-3 7z","book":"M32 8C24 2 12 2 4 5v34c8-3 20-3 28 3 8-6 20-6 28-3V5c-8-3-20-3-28 3z M32 8v34 M10 13c5-1 11-1 16 1 M10 20c5-1 11-1 16 1 M10 27c5-1 11-1 16 1 M38 14c5-2 11-2 16-1 M38 21c5-2 11-2 16-1 M38 28c5-2 11-2 16-1","pencil":"M10 54l4-14L44 10l10 10-30 30z M38 16l10 10 M14 40l10 10","bulb":"M32 6a18 18 0 0 0-10 33c3 2 4 5 4 8h12c0-3 1-6 4-8A18 18 0 0 0 32 6z M26 53h12 M28 59h8","atom":"M29 32a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M6 32A26 10 0 1 0 58 32A26 10 0 1 0 6 32 M19 9.48A26 10 60 1 0 45 54.52A26 10 60 1 0 19 9.48 M45 9.48A26 10 120 1 0 19 54.52A26 10 120 1 0 45 9.48","calc":"M20 6h24a6 6 0 0 1 6 6v40a6 6 0 0 1 -6 6h-24a6 6 0 0 1 -6 -6v-40a6 6 0 0 1 6 -6z M22 12h20a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-20a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2z M22 32h2 M31 32h2 M40 32h2 M22 41h2 M31 41h2 M40 41h2 M22 50h2 M31 50h2 M40 50h2","flask":"M26 6h12 M28 6v16L12 52a5 5 0 0 0 4 7h32a5 5 0 0 0 4-7L36 22V6 M18 42h28","globe":"M8 32a24 24 0 1 0 48 0a24 24 0 1 0 -48 0 M8 32h48 M32 8c8 8 8 40 0 48 M32 8c-8 8-8 40 0 48","ruler":"M2.8 37.3L51.2 9.3L61.2 26.7L12.8 54.7Z M18 36l-3-5 M26 31l-2-3 M33 27l-3-5 M41 22l-2-3 M48 18l-3-5","clock":"M8 32a24 24 0 1 0 48 0a24 24 0 1 0 -48 0 M32 18v14l9 6","note":"M16 6h32a4 4 0 0 1 4 4v44a4 4 0 0 1-4 4H16z M16 6v52 M10 14h10 M10 24h10 M10 34h10 M10 44h10 M24 18h20 M24 26h20 M24 34h14","mag":"M10 26a16 16 0 1 0 32 0a16 16 0 1 0 -32 0 M38 38l18 18","cal":"M8 14h48v42H8z M8 26h48 M20 8v12 M44 8v12 M18 36h6 M30 36h6 M42 36h6 M18 46h6 M30 46h6","comp":"M28 10a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M30 13 16 58 M34 13l14 45 M22 40h20"};
const SPL_AT=[["cap",8,9,54,-8],["pencil",43,5,32,-18],["book",74,12,50,8],["comp",24,20,30,-6],["bulb",86,29,34,6],["atom",3,29,40,0],["calc",8,47,32,-6],["flask",85,47,32,10],["globe",5,66,38,0],["mag",80,64,34,-8],["ruler",40,72,44,-6],["note",14,82,36,6],["cal",52,86,32,4],["clock",80,84,30,0],["book",30,93,28,-6],["atom",66,94,26,0]];
function splash(){const el=$('#splash'),fx=festSplash();el.className='splash v4 v5'+fx.on;
 // The opening: study doodles spread across the page draw themselves in, the logo builds itself (the lower book rises,
 // the upper book settles onto it), then "StudyFlow" fades up. Nothing else on the page. About 3 s, then into the app.
 el.innerHTML=`<div class="s4bg"></div>${fx.bg}
 ${SPL_AT.map(([k,x,y,z,r],i)=>`<svg class="s5d" viewBox="0 0 64 64" aria-hidden="true" style="left:${x}%;top:${y}%;width:${z}px;height:${z}px;transform:rotate(${r}deg);--dl:${(.05+i*.06).toFixed(2)}s"><path pathLength="1" d="${SPL_DD[k]}"/></svg>`).join('')}
 <div class="s4stage"><div class="s5logo"><i class="s5sh"></i><svg viewBox="130 40 420 320" role="img" aria-label="StudyFlow"><defs><filter id="s5glow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="18" flood-color="#22D3EE" flood-opacity=".55"/></filter></defs><path class="bA" fill-rule="evenodd" d="M247 352C277 352 304 352 307 352C310 351 341 351 376 351C412 351 445 351 451 350C457 350 478 350 496 350L531 350L531 348C533 344 536 336 538 330C540 321 541 315 541 307C541 292 538 281 531 271C527 264 526 264 518 261C516 260 513 259 511 258C509 258 507 257 506 257C505 256 504 256 502 255C500 255 498 254 497 254C496 253 494 252 493 252C492 252 490 251 490 251C489 251 488 250 484 249C483 249 482 248 482 248C481 248 479 247 478 247C475 246 470 244 468 243C467 243 466 242 466 242C466 242 465 242 464 242C462 241 454 238 452 238C452 237 450 237 448 236C447 236 444 235 443 234C441 234 440 233 439 233C439 233 439 233 438 233C437 232 436 232 433 230C431 230 430 230 430 229C430 229 429 229 429 229C428 229 426 228 425 228C423 227 420 226 419 226C418 225 417 225 416 224C416 224 413 223 411 222C408 222 406 221 405 220C404 220 403 220 401 219C397 218 390 215 388 214C388 214 386 214 384 213C383 212 380 211 377 210C375 210 372 209 370 208C368 207 366 207 365 206C363 205 358 204 356 203C355 203 347 200 344 198C339 197 337 196 336 196C336 196 335 195 334 195C331 194 328 193 328 193C327 193 325 194 323 195C320 196 310 200 306 202C305 202 304 202 304 202C302 203 294 206 293 207C292 207 291 208 291 208C290 208 290 208 289 208C288 209 286 209 285 210C284 210 281 212 279 212C273 214 257 221 254 222C248 225 247 225 245 226C244 226 239 228 234 230C229 232 223 235 221 236C219 236 217 237 216 238C210 240 206 242 194 247C186 250 179 253 178 253C176 253 172 255 166 258C164 259 161 260 160 260C159 261 157 261 156 262L155 262L155 266C155 270 155 270 156 270C156 270 157 270 158 270C158 269 160 269 161 268C162 268 164 268 166 267C167 266 171 265 174 264C176 264 179 263 180 262C180 262 182 262 184 261C186 260 188 260 189 260C190 259 191 259 192 258C194 258 199 256 208 254C210 253 214 252 216 251C218 250 220 250 220 250C221 249 222 249 224 248C225 248 226 248 227 248C227 247 228 247 228 247C228 247 229 247 230 246C230 246 232 246 234 245C236 244 239 244 241 243C242 242 245 242 247 241C249 240 252 239 255 238C258 237 261 236 262 236C263 236 265 235 266 235C267 234 270 234 272 233C274 232 277 232 278 231C280 230 284 229 288 228C291 227 295 226 297 225C300 224 303 223 309 221C311 220 314 220 314 220C315 219 317 219 319 218C321 217 323 217 323 217C325 216 328 215 328 216C328 216 335 231 335 232C335 232 336 233 336 234C337 235 337 236 337 236C337 237 338 238 338 239C338 240 339 241 339 242C340 244 340 246 341 247C345 260 346 276 345 288C344 301 340 312 333 322C330 325 325 330 322 332C320 333 320 333 317 334C313 334 310 334 300 336C294 336 287 337 279 338C275 338 269 338 266 338C263 339 257 339 254 340C246 340 237 341 228 342C224 342 219 342 215 342C212 343 206 343 202 344C199 344 193 344 190 344C177 346 170 346 165 346C162 347 158 347 157 347C156 347 155 347 155 347C154 348 154 352 155 352C155 353 158 353 173 352C183 352 216 352 247 352Z"/><path class="bB" fill-rule="evenodd" d="M520 257C520 256 520 248 520 247C520 247 519 247 519 246C518 246 518 246 517 246C516 245 515 245 514 244C513 244 512 244 512 244C511 243 509 243 508 242C506 241 504 240 503 240C502 239 500 239 500 239C500 239 500 239 499 238C499 238 496 237 492 236C487 234 474 228 472 227C471 227 469 226 468 226C466 225 464 224 464 224C464 224 462 223 460 223C458 222 454 220 452 220C450 219 447 218 446 217C444 216 432 212 432 211C431 211 430 210 428 210C426 209 424 208 424 208C424 208 422 208 421 207C419 206 417 205 416 205C414 204 411 203 409 202C407 201 405 200 404 200C404 200 404 200 404 200C404 200 403 200 402 200C402 199 399 198 396 197C389 194 386 193 385 192C384 192 383 192 383 192C381 191 368 186 367 185C366 185 365 184 365 184C364 184 363 184 362 183C361 183 358 182 356 181C354 180 351 179 351 179C351 179 350 179 346 177C346 176 344 176 342 175C340 174 337 173 334 172C329 170 327 170 326 170C325 171 324 171 319 173C317 174 314 176 312 176C311 176 308 178 305 179C302 180 298 182 296 183C293 184 289 186 287 186C275 192 273 192 270 194C270 194 268 195 266 195C264 196 260 198 258 198C256 199 252 201 250 202C248 202 246 204 244 204C243 205 241 206 240 206C239 207 238 207 237 207C237 207 237 207 236 208C236 208 234 208 232 209C231 210 230 210 229 210C228 211 218 215 215 216C214 217 212 217 212 218C210 218 204 221 204 221C204 221 203 221 202 221C202 222 200 222 199 223C198 223 195 224 194 225C192 226 191 226 190 226C190 227 186 228 183 229C180 231 176 232 174 233C172 234 171 234 171 234C171 234 170 235 169 235C167 236 165 237 165 237C164 237 164 236 163 234C162 233 161 231 161 231C158 225 154 213 153 204C152 200 152 186 153 182C153 178 155 171 156 169C156 168 156 167 156 166C157 164 157 163 158 163C158 162 158 162 158 162C158 160 160 159 164 157C168 155 169 154 177 150C178 150 180 148 181 148C183 147 184 146 185 146C185 145 187 144 189 143C191 142 193 141 194 141C194 140 197 139 198 138C200 137 202 136 203 136C203 136 205 135 206 134C207 134 210 132 212 131C214 130 218 128 219 127C220 127 222 126 223 125C224 125 226 124 228 123C229 122 231 121 232 120C233 120 235 118 237 118C239 117 240 116 240 116C241 116 242 115 243 114C246 113 247 112 251 110C252 110 254 108 255 108C257 107 259 106 260 105C260 105 263 103 266 102C270 100 272 99 276 96C279 95 282 93 285 92C291 89 293 87 295 86C296 86 297 85 297 85C297 85 299 84 300 83C305 81 307 80 311 78C313 77 314 76 314 76C315 75 319 73 323 71C325 70 326 70 326 69C327 69 328 69 330 70C334 73 343 79 346 80C347 81 350 82 351 83C354 85 354 85 358 88C360 89 361 90 362 90C362 90 364 91 365 92C369 95 376 99 380 102C382 103 384 104 385 105C386 105 388 107 390 108C391 109 393 110 394 111C396 111 398 113 400 114C402 115 405 117 406 118C406 118 408 119 410 120C411 121 414 123 417 125C421 128 425 130 426 130C426 130 428 132 430 133C432 134 437 137 441 140C444 142 448 144 449 145C450 145 452 147 454 148C455 149 458 150 459 151C460 152 463 153 465 155C468 157 471 158 471 159C473 160 475 161 485 167C488 169 490 170 490 170C490 171 492 172 494 173C495 174 497 175 498 175C498 175 500 177 502 178C504 179 509 182 513 184C516 187 520 189 520 189C520 189 520 188 520 182L520 176L518 175C517 174 515 172 513 172C511 170 498 161 494 159C491 157 483 151 477 147C474 146 471 143 470 143C469 142 465 139 461 137C458 134 454 132 454 132C453 131 448 128 442 124C436 120 430 116 430 116C429 115 427 114 424 112C422 110 419 108 417 108C414 106 400 96 394 92C391 90 389 89 389 88C386 87 378 82 378 81C377 81 352 64 351 64C351 63 345 60 339 55L328 48L326 49C326 49 323 51 321 52C319 53 316 54 316 55C315 55 314 56 312 57C311 57 309 58 308 59C308 59 306 60 304 61C303 62 301 63 300 64C299 64 298 65 298 65C297 65 296 66 294 67C293 68 290 69 289 69C288 70 287 71 286 71C285 72 282 73 280 74C278 76 277 76 276 77C276 77 269 81 265 83C264 84 262 84 262 85C261 85 259 86 255 88C254 89 251 91 250 92C248 92 245 94 244 95C242 95 240 97 238 98C237 98 235 100 234 100C233 101 231 102 230 102C228 103 226 104 225 105C224 106 222 107 222 107C221 107 219 108 218 109C216 110 214 111 212 112C210 113 209 114 209 114C209 114 208 115 206 116C205 116 204 117 204 117C203 117 202 118 200 119C198 120 196 121 196 121C196 121 195 122 195 122C194 122 188 126 187 126C187 126 186 126 186 127C186 127 176 132 172 134C171 135 170 136 169 136C169 136 167 137 166 138C165 138 163 140 162 140C161 141 160 141 160 141C160 141 159 141 159 142C158 142 156 143 155 144C153 145 152 146 152 146C150 147 149 148 148 151C144 157 143 161 141 171C140 176 139 182 139 191C139 196 139 201 139 203C140 204 140 206 140 207C140 211 142 219 144 224C144 228 147 236 148 237C148 238 148 238 148 238C148 238 148 239 148 240C149 240 150 242 150 244C151 246 152 248 153 250C154 251 154 253 155 254C155 255 155 255 156 255C157 255 158 254 158 254C159 254 163 252 163 252C164 252 165 252 166 251C167 250 171 249 175 247C178 246 182 244 182 244C188 242 203 236 209 233C212 232 216 230 219 229C222 228 225 226 227 226C228 225 230 224 231 224C232 224 234 223 235 222C236 222 239 221 241 220C246 218 255 214 262 211C267 209 268 209 270 208C270 208 272 207 274 206C276 206 277 205 278 204C278 204 279 204 279 204C279 204 280 204 281 203C283 202 284 202 285 201C287 201 288 200 290 200C290 199 292 199 293 198C295 198 297 197 298 196C299 196 300 195 301 195C301 195 302 195 303 194C305 193 311 191 311 191C311 191 312 190 313 190C314 189 317 188 319 188C321 187 324 186 325 185C327 184 328 184 329 184C329 184 334 186 339 188C352 193 354 194 358 195C361 196 365 198 367 199C369 199 371 200 372 201C373 201 373 201 374 201C374 202 375 202 376 202C378 203 379 203 380 204C380 204 382 204 383 205C385 206 388 207 390 208C393 209 403 212 411 216C413 216 415 217 416 218C416 218 418 218 419 219C421 220 422 220 422 220C422 220 423 220 423 220C424 221 431 224 438 226C439 227 442 228 443 228C444 228 446 229 448 230C450 231 453 232 455 233C457 233 460 234 461 235C463 236 465 236 466 237C467 238 470 238 471 239C472 239 474 240 476 241C479 242 480 242 482 243C483 244 484 244 484 244C484 244 485 244 485 244C486 245 487 245 490 246C491 247 493 247 494 248C496 248 498 249 499 250C500 250 503 251 504 252C506 252 508 253 510 254C512 255 514 256 516 256C519 258 520 258 520 257Z"/>${fx.hat}</svg></div>
  <div class="s5wm"><span class="st">Study</span><span class="fl">Flow</span></div>${fx.hi}</div>`;
 setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),700)},3100)}

/* ---------- 5-step intro (same as the app and prototype) ---------- */
const SUB={Maths:['#DCD2FF','#5B3FD1'],Physics:['#CFE6FF','#1D63B8'],English:['#FFDFC6','#B4541A'],Biology:['#C8F4E1','#15805A'],History:['#FFD3E5','#B02A5E']};
const demoWeek=()=>{const cls=[[0,20],[0,58],[1,8],[2,40],[3,8],[3,70],[4,26]],stu=[[0,104],[1,62],[1,128],[2,100],[3,134],[4,88]],sk=Object.keys(SUB);
 return `<div style="position:absolute;inset:22px 18px 76px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px">${['M','T','W','T','F'].map((d,i)=>`<div style="position:relative"><div class="wl" style="text-align:center;font-size:11px;font-weight:800">${d}</div>${cls.filter(c=>c[0]===i).map((c,k)=>`<span class="pop wcls" style="position:absolute;left:0;right:0;top:${c[1]+20}px;height:28px;border-radius:10px;animation-delay:${.2+i*.08+k*.05}s"></span>`).join('')}${stu.filter(c=>c[0]===i).map((c,k)=>`<span class="pop wstu" style="position:absolute;left:0;right:0;top:${c[1]+20}px;height:32px;border-radius:10px;border-left:4px solid ${SUB[sk[(i+k)%5]][1]};animation-delay:${1+i*.14+k*.1}s"></span>`).join('')}</div>`).join('')}</div>
 <div class="glass pop" style="position:absolute;left:16px;right:16px;bottom:16px;padding:10px 12px;display:flex;gap:10px;align-items:center;font-size:13px;font-weight:700;animation-delay:2.4s">${ORB('sm')}Physics study starts in 10 min</div>`};
const OB0=[
['Your <span class="mk" style="--mc:#6D5BFF;--md:.3s">timetable</span>, built for you','Pick your programme (118 from universities across Ghana) and add your classes once. StudyFlow fits study sessions into your free time and shows what\'s on right now.',demoWeek],
['Charge your brain','Focus with a glowing timer, then take a quick quiz. Every session earns XP and shows you what to review.',()=>`<div class="pop" style="position:absolute;left:50%;top:34px;width:150px;height:150px;margin-left:-75px;animation-delay:.2s">${ORB()}</div><div class="pop" style="position:absolute;left:0;right:0;top:92px;text-align:center;font-size:38px;font-weight:800;letter-spacing:-2px;color:#121024;animation-delay:.6s">100<small style="font-size:16px">%</small></div>${['F = m × a','F = m ÷ a'].map((t,i)=>`<div class="pop" style="position:absolute;left:24px;right:24px;top:${206+i*50}px;padding:11px 14px;border-radius:18px;background:${i?'#fff':'#F0FBF3'};border:1.5px solid ${i?'var(--line)':'var(--ok)'};font-weight:700;font-size:14px;animation-delay:${1.2+i*.15}s">${t}</div>`).join('')}<div class="pop" style="position:absolute;right:22px;top:40px;background:var(--ink);color:#fff;font-weight:800;padding:6px 12px;border-radius:99px;font-size:13px;animation-delay:1.8s">+80 XP</div>`],
['Meet Donxy','Your tutor and companion. Clear step-by-step answers, notes from your lecture slides, real pictures you can tap to see full screen, and any answer saved as Word or PDF.',()=>`<div class="msg me pop" style="position:absolute;right:16px;top:24px;animation-delay:.3s">How do I find the gradient of a line?</div><div class="msg ai pop typing" style="position:absolute;left:16px;top:92px;animation-delay:1s"><i></i><i></i><i></i></div><div class="msg ai pop" style="position:absolute;left:16px;top:92px;animation-delay:2.1s">Rise over run! Pick two points:<br><b>m = (y₂ − y₁) ÷ (x₂ − x₁)</b></div><div class="msg ai pop" style="position:absolute;left:16px;top:172px;animation-delay:2.8s">Want to try one together?</div><div class="msg me pop" style="position:absolute;right:16px;top:236px;animation-delay:3.5s">Yes please!</div>`],
['Never <span class="mk" style="--mc:#FF9A62;--md:.3s">miss</span> a class','Turn on alarm-style reminders. Every class and study session rings with sound, so you hear it even when your phone isn\'t in your hand.',()=>`<div class="pop" style="position:absolute;left:18px;right:18px;top:26px;padding:14px;border-radius:22px;background:rgba(255,255,255,.95);color:${CLC('#251D3A')};box-shadow:0 18px 40px -18px rgba(0,0,0,.35);animation-delay:.2s"><div style="display:flex;align-items:center;gap:10px"><span class="ring-bell" style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:linear-gradient(135deg,#FFB35E,#FF7A6B);color:#fff;font-size:20px"></span><div style="min-width:0"><b style="font-size:14px;display:block">Data Structures in 10 min</b><span style="font-size:12px;color:${CLC('#6B6290')}">LT 2 · 08:00</span></div></div><div style="display:flex;gap:8px;margin-top:12px"><span style="flex:1;text-align:center;padding:9px;border-radius:99px;background:${CLC('#F1ECFF')};color:${CLC('#5B3BDB')};font-weight:800;font-size:13px">Snooze 5 min</span><span style="flex:1;text-align:center;padding:9px;border-radius:99px;background:linear-gradient(135deg,${CLC('#7B4DFF')},${CLC('#5B2EE6')});color:#fff;font-weight:800;font-size:13px">I'm on it</span></div></div><div class="pop" style="position:absolute;left:0;right:0;top:168px;text-align:center;font-size:12.5px;font-weight:700;color:rgba(255,255,255,.92);animation-delay:.9s">iPhone: Calendar alarms · Android: rings like an alarm</div>`],
['A <span class="mk" style="--mc:#E56FA0;--md:.3s">verse</span> for every day','Set your quiet time and StudyFlow reminds you with a Bible verse. Sit with it, pray, and start the day calm.',()=>`<div class="pop" style="position:absolute;left:18px;right:18px;top:22px;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:18px;background:rgba(255,255,255,.92);color:#3B2A4A;animation-delay:.3s;box-shadow:0 10px 20px -12px rgba(0,0,0,.35)"><span style="width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#FFB46B,#E77FA8);font-size:13px">✦</span><div><b style="font-size:12px">Quiet time · 06:00</b><div style="font-size:11px;opacity:.75">Your verse for today is ready</div></div></div><div class="pop" style="position:absolute;left:18px;right:18px;top:96px;padding:16px;border-radius:22px;background:linear-gradient(135deg,#FFE3C4,#FFD1DC 55%,#E5DBFF);color:#3B2A4A;animation-delay:1.1s;box-shadow:0 14px 28px -16px rgba(0,0,0,.4)"><div style="font-family:Georgia,serif;font-style:italic;font-size:16px;line-height:1.45">“The LORD is my shepherd: I shall lack nothing. He makes me lie down in green pastures. He leads me beside still waters.”</div><div style="font-weight:800;font-size:13px;margin-top:8px">Psalm 23:1-2</div></div>`],
['Watch yourself <span class="mk" style="--mc:#6D5BFF;--md:.3s">grow</span>','Light up your mastery dots, keep your streak and level up. Pick an avatar or your own photo, and make StudyFlow yours.',()=>{const rows=[['Discrete Mathematics',70,'#C2621F'],['Computer Networks',55,'#7C3AED'],['Database Systems',35,'#B02A5E']];return `<div class="pop" style="position:absolute;left:18px;right:18px;top:20px;padding:14px;border-radius:22px;background:rgba(255,255,255,.95);color:#251D3A;animation-delay:.2s"><div style="display:flex;align-items:center;justify-content:space-between"><b style="font-size:26px;letter-spacing:-1px">7<small style="font-size:12px;letter-spacing:0;color:#6B6290"> day streak</small></b><span style="width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:20px;background:radial-gradient(circle at 30% 25%,#FFE6B8,#FFB35E)"></span></div>${rows.map(([n,p,c],r)=>`<div style="margin-top:10px"><div style="font-size:12px;font-weight:700;display:flex;justify-content:space-between">${n}<span>${p}%</span></div><div style="display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin-top:5px">${Array.from({length:10},(_,i)=>`<i class="pop" style="display:block;aspect-ratio:1;border-radius:50%;background:${i<p/10?c:'#ECE6FA'};animation-delay:${.5+r*.25+i*.04}s"></i>`).join('')}</div></div>`).join('')}</div>`}],];
/* Intro v5: seven ideas on the StudyFlow purple, each with a small live demo. Swipe, tap the dots, or let it play. */
const OB=[
 ['Your week, <span class="mk" style="--mc:#B9A2FF;--md:.3s">sorted</span>.','Drop in your timetable once. StudyFlow finds the perfect time to study, every day.',()=>`<div class="pop obnote" style="animation-delay:.2s"><span class="ring-bell" style="background:linear-gradient(135deg,${CLC('#8E6BFF')},${CLC('#E58BF0')})"></span><div><b>Physics · 4:00 PM</b><small>Fits your free time</small></div></div><div class="pop obchip" style="animation-delay:1.1s">Week planned in seconds</div>`],
 ['Focus like <span class="mk" style="--mc:#FFB45C;--md:.3s">never before</span>','One tap starts a calm timer. Then a quick quiz shows what you really know.',()=>`<div class="pop obring" style="animation-delay:.15s"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" class="t"/><circle cx="60" cy="60" r="50" class="p"/></svg><b>24:59</b><small>Focusing</small></div><div class="pop obchip" style="animation-delay:1.2s">Quiz me · 15 questions</div>`],
 ['Meet <span class="mk" style="--mc:#FF8FC8;--md:.3s">Donxy</span>, your study genius','Stuck at 2 AM? Donxy explains it step by step, any time you need it.',()=>`<div class="msg me pop" style="animation-delay:.3s">How do I find the gradient of a line?</div><div class="msg ai obtype" style="animation-delay:.9s"><i></i><i></i><i></i></div><div class="msg ai pop" style="animation-delay:1.9s">Rise over run! Pick two points:<br><b>m = (y₂ − y₁) ÷ (x₂ − x₁)</b></div>`],
 ['32 slides. <span class="mk" style="--mc:#7FE0C4;--md:.3s">One page.</span>','Upload your lecture slides and get every key point in one clean summary.',()=>`<div class="pop obpdf" style="animation-delay:.2s"><i>PDF</i><span><b>Week 5 · Linked lists</b><small>32 slides</small></span></div><div class="pop obchip" style="animation-delay:1.2s">Summary ready</div>`],
 ['Be on <span class="mk" style="--mc:#FF9A62;--md:.3s">time</span> for every class','Reminders before each class and study session help you get there on time.',()=>`<div class="pop obnote" style="animation-delay:.2s"><span class="ring-bell"></span><div><b>Data Structures in 10 min</b><small>LT 2 · 8:00 AM</small></div></div>`],
 ['Start every day <span class="mk" style="--mc:#FFC98A;--md:.3s">calm</span>','A daily verse from the Bible or the Qur\'an, waiting in your morning reminder.',()=>`<div class="pop obverse" style="animation-delay:.2s"><small>TODAY'S VERSE</small><b>“Surely with difficulty is ease.”</b><span>Ash-Sharh 94:5</span></div>`],
 ['Your best semester <span class="mk" style="--mc:#B9A2FF;--md:.3s">starts now</span>','Study a little each day and watch your streak grow. Ready to meet StudyFlow?',()=>b7Scene()],
];
// Last intro page: Donxy floats up holding a glossy "7" balloon (a 7-day streak), over a soft shadow. No card, nothing else.
function b7Scene(){const P='M72 36H138Q122 82 104 132';
 return `<div class="b7" role="img" aria-label="Donxy holding a balloon shaped like the number 7, for a 7-day streak"><div class="b7f">
  <svg class="b7s" viewBox="0 0 220 310" aria-hidden="true"><defs><linearGradient id="b7g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9CBBE8"/><stop offset=".5" stop-color="#5D85C2"/><stop offset="1" stop-color="#3A61A0"/></linearGradient></defs>
   <path class="b7str" d="M99 156C95 198 186 184 188 219" fill="none" stroke-width="2.4" stroke-linecap="round"/>
   <g class="b7b"><path d="${P}" transform="translate(5 6)" fill="none" stroke="#2B4C83" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${P}" fill="none" stroke="url(#b7g)" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M78 26H112" stroke="#fff" stroke-opacity=".7" stroke-width="6.5" stroke-linecap="round"/><circle cx="123" cy="26" r="3.6" fill="#fff" fill-opacity=".7"/>
    <path d="M136 50Q130 70 123 86" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(98.5 151) rotate(20)"><rect x="-8" y="-3" width="16" height="8" rx="3.5" fill="#2B4C83"/><rect x="-6" y="-1.5" width="12" height="2.5" rx="1.2" fill="#fff" fill-opacity=".35"/></g></g>
  </svg><div class="b7dx">${DONXY()}</div></div><i class="b7sh"></i></div>`}
const OB_MS=7000;
// Little live touches: the focus timer ticks, Donxy "types", the streak counts up.
function obLive(){clearInterval(obLive.h);const v=document.querySelector('.ob2-stage');if(!v)return;
 const tm=v.querySelector('.obring b');if(tm){let s=24*60+59;obLive.h=setInterval(()=>{if(!document.body.contains(tm))return clearInterval(obLive.h);s--;tm.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`},1000)}
 const sk=v.querySelector('.obstreak b');if(sk){let n=0;sk.textContent='0';const h=setInterval(()=>{n++;sk.textContent=n;if(n>=7)clearInterval(h)},140)}}
function autoOb(){clearTimeout(autoOb.h);if(st.stage==='intro'&&st.ob<OB.length-1&&!st.obPause)autoOb.h=setTimeout(()=>{if(st.stage==='intro'&&!st.obPause){st.ob++;st.obDir='fr';render();autoOb()}},OB_MS)}
// Swipe through the intro; touching it pauses the auto-play.
(()=>{let x0=null,y0=0;document.addEventListener('touchstart',e=>{if(st.stage!=='intro')return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 document.addEventListener('touchend',e=>{if(st.stage!=='intro'||x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){if(dx<0&&st.ob<OB.length-1){st.ob++;st.obDir='fr'}else if(dx>0&&st.ob>0){st.ob--;st.obDir='fl'}else return;render();autoOb()}},{passive:true})})();
function intro(){const i=st.ob,[t,p,pic]=OB[i],C=2*Math.PI*25,last=i===OB.length-1;setTimeout(obLive,0);
 return `<div class="ob2 simple"><div class="ob2-bg"><i class="aur a1"></i><i class="aur a2"></i><i class="aur a3"></i>${obDoodles()}</div>
  ${obHead(i?'obback':'','intro'+i,`<button class="ob2-skip" data-act="skip">Skip</button>`)}
  <div class="ob2-frame ${st.obDir}" data-act="obnext"><div class="ob2-stage s${i}">${pic()}</div></div>
  <div class="ob2-text"><h1 key="${i}">${t.replace(/--mc:(#[0-9A-Fa-f]{6})/g,(m,c)=>'--mc:'+CLC(c))}</h1><p key="${i}">${p}</p></div>
  <div class="ob2-nav"><div class="ob2-dots">${OB.map((_,j)=>`<i class="${j===i?'on':''}" data-obgo="${j}"></i>`).join('')}</div>
   <button class="ob2-next ${last?'go':''}" data-act="obnext" aria-label="${last?'Get started':'Next'}">${last?'<span>Let\'s go</span>':`<svg viewBox="0 0 56 56"><circle cx="28" cy="28" r="25" class="t"/><circle cx="28" cy="28" r="25" class="p" style="stroke-dasharray:${C};animation-duration:${OB_MS}ms"/></svg><b><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></b>`}</button></div></div>`}

/* =====================================================================
   WELCOME, NAME, SETUP
   ===================================================================== */
// Welcome: one headline, a study-desk scene with live StudyFlow cards, and one clear button. Follows the chosen style.
const WL_ART=`<svg class="wl-svg" viewBox="0 0 360 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
 <linearGradient id="wlsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFD9FF"/><stop offset="1" stop-color="#F3F8FF"/></linearGradient>
 <linearGradient id="wlskyn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121A3A"/><stop offset="1" stop-color="#2C3A6B"/></linearGradient></defs>
 <rect class="wl-desk" x="-40" y="240" width="440" height="13" rx="3"/><rect class="wl-desk2" x="-40" y="251" width="440" height="60"/>
 <g transform="translate(21.6 36) scale(.88)"><rect class="wl-frame" x="226" y="16" width="120" height="172" rx="10"/><rect class="wl-sky" x="234" y="24" width="104" height="156" rx="6"/>
 <g class="wl-day"><circle cx="306" cy="58" r="15" fill="#FFE6A3"/><circle cx="306" cy="58" r="24" fill="#FFE6A3" opacity=".25"/></g>
 <g class="wl-night" fill="#F5F1DC"><circle cx="306" cy="56" r="10"/><circle cx="312" cy="52" r="9" class="wl-skycut"/><circle cx="252" cy="44" r="1.4"/><circle cx="270" cy="70" r="1.1"/><circle cx="326" cy="92" r="1.3"/><circle cx="246" cy="98" r="1"/></g>
 <path class="wl-hill" d="M234 152Q258 132 284 146T338 138V180H234Z"/><path class="wl-hill2" d="M234 166Q266 152 300 164T338 160V180H234Z"/>
 <path class="wl-bar" d="M286 24V180M234 102H338"/><rect class="wl-frame" x="220" y="184" width="132" height="8" rx="3"/>
 <path class="wl-pot" d="M22 200H66L61 236H27Z"/><g class="wl-leaf"><path d="M44 202C30 182 16 172 8 150C26 156 40 172 44 202Z"/><path d="M44 202C42 176 46 150 58 128C64 152 56 178 44 202Z"/><path d="M44 202C54 184 70 176 86 172C80 190 64 200 44 202Z"/><path class="d" d="M44 202C34 190 30 176 30 160C40 170 44 186 44 202Z"/><path class="d" d="M44 202C52 188 58 174 70 162C68 178 58 194 44 202Z"/></g>
 <rect class="wl-lid" x="160" y="148" width="106" height="76" rx="7"/><rect class="wl-scr" x="166" y="154" width="94" height="64" rx="3"/>
 <rect class="wl-a" x="172" y="160" width="26" height="4" rx="2"/><rect class="wl-a" x="172" y="170" width="54" height="9" rx="3"/><rect class="wl-b" x="172" y="183" width="74" height="9" rx="3"/><rect class="wl-c" x="172" y="196" width="40" height="9" rx="3"/><circle class="wl-c" cx="248" cy="162" r="3"/>
 <path class="wl-base" d="M152 224H274L280 232Q280 235 276 235H150Q146 235 146 232Z"/>
 <path class="wl-steam" d="M298 196q-4-6 0-12t0-12M308 198q-4-6 0-12t0-12"/><rect class="wl-mug" x="290" y="204" width="26" height="31" rx="6"/><path class="wl-mugh" d="M316 212q10 0 10 8t-10 8"/>
 <path class="wl-top" d="M84 300C82 236 86 204 104 192Q122 184 140 192C158 204 162 236 162 300Z"/>
 <path class="wl-arm" d="M150 206Q168 214 186 226"/><circle class="wl-skin" cx="189" cy="228" r="6.5"/>
 <rect class="wl-skin" x="114" y="170" width="16" height="18" rx="6"/><ellipse class="wl-skin" cx="145" cy="152" rx="5" ry="7"/>
 <g class="wl-hair"><circle cx="122" cy="148" r="25"/><circle cx="104" cy="134" r="9"/><circle cx="116" cy="124" r="10"/><circle cx="131" cy="125" r="10"/><circle cx="142" cy="135" r="8"/><circle cx="100" cy="149" r="8"/><circle cx="106" cy="162" r="8"/></g>
 <path class="wl-sh" d="M98 196Q122 188 146 196"/>
 <rect class="wl-chair" x="70" y="226" width="104" height="90" rx="20"/><rect class="wl-chair2" x="80" y="234" width="84" height="6" rx="3"/></g>
</svg>`;
function welcome(){const tk=D.tasks?.find(t=>!t.done)?.title||'Lab report';
 return `<div class="wl"><div class="wl-head"><span class="wl-logo">${obLogo('welcome')}</span>
 <h1 class="in">Your study week,<br><em>planned</em> around<br>your classes</h1>
 <p class="in">Study sessions fitted into your free time, a tutor for every question, and your progress in one place. Free for university and Senior High School students.</p></div>
 <div class="wl-art" role="img" aria-label="A student studying at a desk, with StudyFlow's focus timer, a finished task and course progress floating beside the laptop">${WL_ART}
  <div class="wl-card wl-c1" aria-hidden="true"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" class="t"/><circle cx="18" cy="18" r="14" class="p"/></svg><span><small>Focus</small><b>24:59</b></span></div>
  <div class="wl-card wl-c2" aria-hidden="true"><i>${ic('check',14,3)}</i><span><b>${esc(tk.length>16?tk.slice(0,15)+'…':tk)}</b><small>Done</small></span></div>
  <div class="wl-card wl-c3" aria-hidden="true"><small>Mastery</small><span class="wl-bars"><i style="height:38%"></i><i style="height:52%"></i><i style="height:46%"></i><i style="height:68%"></i><i style="height:74%"></i><i style="height:92%"></i></span><b>+12%</b></div></div>
 <div class="wl-sheet"><button class="wl-go" data-act="welcome">Get started ${ic('arrow',18,2.4)}</button>
  <p>Already use StudyFlow? <button class="wl-link" data-act="restore">Restore your backup</button></p></div></div>`}
function ageScreen(){
 if(!D.level)return `<div style="padding-top:8px">${obHead('lvlback','lvl')}<h1 class="in">Where do you study${D.name?', '+esc(D.name):''}?</h1><p class="mute in">StudyFlow sets itself up for your school.</p>
  <button class="card in lvl" data-act="lvluni"><span class="lvi">${ic('grad',20)}</span><span><b>University or college</b><small>Lectures, semesters and Donxy, your AI tutor (18 and over)</small></span></button>
  <button class="card in lvl" data-act="lvlshs"><span class="lvi">${ic('book',20)}</span><span><b>Senior High School</b><small>Classes, terms, study plans, focus and notes</small></span></button>
  <p class="mute in legal">By continuing you agree to StudyFlow's <a href="terms.html" target="_blank" rel="noopener">Terms of Use</a> and <a href="privacy.html" target="_blank" rel="noopener">Privacy Policy</a>. Under 18? Please read them with a parent or guardian.</p></div>`;
 if(D.adult===false&&D.level==='uni')return `<div style="padding-top:8px">${obHead('agereset','u18')}<div style="padding-top:20px;text-align:center"><h1 class="in">Welcome!</h1>
  <p class="mute in">Donxy's AI is for students aged 18 and over, so it's switched off for you. Everything else in StudyFlow is yours to use.</p>
  <button class="pill" style="margin-top:24px" data-act="agego">Continue</button><br><button class="pill soft" style="margin-top:10px" data-act="agereset">I chose the wrong answer</button></div></div>`;
 return `<div style="padding-top:8px">${obHead('ageback','age')}<h1 class="in">Are you 18 or older${D.name?', '+esc(D.name):''}?</h1><p class="mute in">Donxy, the AI tutor, is for students aged 18 and over.</p>
  <button class="card in" style="width:100%;text-align:left;margin-top:16px;padding:18px" data-act="age18"><b>Yes, I'm 18 or older</b></button>
  <button class="card in" style="width:100%;text-align:left;margin-top:10px;padding:18px" data-act="ageunder"><b>No, I'm under 18</b></button></div>`}
// The StudyFlow logo (two stacked books) with the opening page's animation, at the top centre of every start-up page.
// It plays when the page changes, not on every small update (ticking a course, typing).
const OBL_SVG=`<svg viewBox="130 40 420 320" aria-hidden="true"><path class="bA" fill-rule="evenodd" d="M247 352C277 352 304 352 307 352C310 351 341 351 376 351C412 351 445 351 451 350C457 350 478 350 496 350L531 350L531 348C533 344 536 336 538 330C540 321 541 315 541 307C541 292 538 281 531 271C527 264 526 264 518 261C516 260 513 259 511 258C509 258 507 257 506 257C505 256 504 256 502 255C500 255 498 254 497 254C496 253 494 252 493 252C492 252 490 251 490 251C489 251 488 250 484 249C483 249 482 248 482 248C481 248 479 247 478 247C475 246 470 244 468 243C467 243 466 242 466 242C466 242 465 242 464 242C462 241 454 238 452 238C452 237 450 237 448 236C447 236 444 235 443 234C441 234 440 233 439 233C439 233 439 233 438 233C437 232 436 232 433 230C431 230 430 230 430 229C430 229 429 229 429 229C428 229 426 228 425 228C423 227 420 226 419 226C418 225 417 225 416 224C416 224 413 223 411 222C408 222 406 221 405 220C404 220 403 220 401 219C397 218 390 215 388 214C388 214 386 214 384 213C383 212 380 211 377 210C375 210 372 209 370 208C368 207 366 207 365 206C363 205 358 204 356 203C355 203 347 200 344 198C339 197 337 196 336 196C336 196 335 195 334 195C331 194 328 193 328 193C327 193 325 194 323 195C320 196 310 200 306 202C305 202 304 202 304 202C302 203 294 206 293 207C292 207 291 208 291 208C290 208 290 208 289 208C288 209 286 209 285 210C284 210 281 212 279 212C273 214 257 221 254 222C248 225 247 225 245 226C244 226 239 228 234 230C229 232 223 235 221 236C219 236 217 237 216 238C210 240 206 242 194 247C186 250 179 253 178 253C176 253 172 255 166 258C164 259 161 260 160 260C159 261 157 261 156 262L155 262L155 266C155 270 155 270 156 270C156 270 157 270 158 270C158 269 160 269 161 268C162 268 164 268 166 267C167 266 171 265 174 264C176 264 179 263 180 262C180 262 182 262 184 261C186 260 188 260 189 260C190 259 191 259 192 258C194 258 199 256 208 254C210 253 214 252 216 251C218 250 220 250 220 250C221 249 222 249 224 248C225 248 226 248 227 248C227 247 228 247 228 247C228 247 229 247 230 246C230 246 232 246 234 245C236 244 239 244 241 243C242 242 245 242 247 241C249 240 252 239 255 238C258 237 261 236 262 236C263 236 265 235 266 235C267 234 270 234 272 233C274 232 277 232 278 231C280 230 284 229 288 228C291 227 295 226 297 225C300 224 303 223 309 221C311 220 314 220 314 220C315 219 317 219 319 218C321 217 323 217 323 217C325 216 328 215 328 216C328 216 335 231 335 232C335 232 336 233 336 234C337 235 337 236 337 236C337 237 338 238 338 239C338 240 339 241 339 242C340 244 340 246 341 247C345 260 346 276 345 288C344 301 340 312 333 322C330 325 325 330 322 332C320 333 320 333 317 334C313 334 310 334 300 336C294 336 287 337 279 338C275 338 269 338 266 338C263 339 257 339 254 340C246 340 237 341 228 342C224 342 219 342 215 342C212 343 206 343 202 344C199 344 193 344 190 344C177 346 170 346 165 346C162 347 158 347 157 347C156 347 155 347 155 347C154 348 154 352 155 352C155 353 158 353 173 352C183 352 216 352 247 352Z"/><path class="bB" fill-rule="evenodd" d="M520 257C520 256 520 248 520 247C520 247 519 247 519 246C518 246 518 246 517 246C516 245 515 245 514 244C513 244 512 244 512 244C511 243 509 243 508 242C506 241 504 240 503 240C502 239 500 239 500 239C500 239 500 239 499 238C499 238 496 237 492 236C487 234 474 228 472 227C471 227 469 226 468 226C466 225 464 224 464 224C464 224 462 223 460 223C458 222 454 220 452 220C450 219 447 218 446 217C444 216 432 212 432 211C431 211 430 210 428 210C426 209 424 208 424 208C424 208 422 208 421 207C419 206 417 205 416 205C414 204 411 203 409 202C407 201 405 200 404 200C404 200 404 200 404 200C404 200 403 200 402 200C402 199 399 198 396 197C389 194 386 193 385 192C384 192 383 192 383 192C381 191 368 186 367 185C366 185 365 184 365 184C364 184 363 184 362 183C361 183 358 182 356 181C354 180 351 179 351 179C351 179 350 179 346 177C346 176 344 176 342 175C340 174 337 173 334 172C329 170 327 170 326 170C325 171 324 171 319 173C317 174 314 176 312 176C311 176 308 178 305 179C302 180 298 182 296 183C293 184 289 186 287 186C275 192 273 192 270 194C270 194 268 195 266 195C264 196 260 198 258 198C256 199 252 201 250 202C248 202 246 204 244 204C243 205 241 206 240 206C239 207 238 207 237 207C237 207 237 207 236 208C236 208 234 208 232 209C231 210 230 210 229 210C228 211 218 215 215 216C214 217 212 217 212 218C210 218 204 221 204 221C204 221 203 221 202 221C202 222 200 222 199 223C198 223 195 224 194 225C192 226 191 226 190 226C190 227 186 228 183 229C180 231 176 232 174 233C172 234 171 234 171 234C171 234 170 235 169 235C167 236 165 237 165 237C164 237 164 236 163 234C162 233 161 231 161 231C158 225 154 213 153 204C152 200 152 186 153 182C153 178 155 171 156 169C156 168 156 167 156 166C157 164 157 163 158 163C158 162 158 162 158 162C158 160 160 159 164 157C168 155 169 154 177 150C178 150 180 148 181 148C183 147 184 146 185 146C185 145 187 144 189 143C191 142 193 141 194 141C194 140 197 139 198 138C200 137 202 136 203 136C203 136 205 135 206 134C207 134 210 132 212 131C214 130 218 128 219 127C220 127 222 126 223 125C224 125 226 124 228 123C229 122 231 121 232 120C233 120 235 118 237 118C239 117 240 116 240 116C241 116 242 115 243 114C246 113 247 112 251 110C252 110 254 108 255 108C257 107 259 106 260 105C260 105 263 103 266 102C270 100 272 99 276 96C279 95 282 93 285 92C291 89 293 87 295 86C296 86 297 85 297 85C297 85 299 84 300 83C305 81 307 80 311 78C313 77 314 76 314 76C315 75 319 73 323 71C325 70 326 70 326 69C327 69 328 69 330 70C334 73 343 79 346 80C347 81 350 82 351 83C354 85 354 85 358 88C360 89 361 90 362 90C362 90 364 91 365 92C369 95 376 99 380 102C382 103 384 104 385 105C386 105 388 107 390 108C391 109 393 110 394 111C396 111 398 113 400 114C402 115 405 117 406 118C406 118 408 119 410 120C411 121 414 123 417 125C421 128 425 130 426 130C426 130 428 132 430 133C432 134 437 137 441 140C444 142 448 144 449 145C450 145 452 147 454 148C455 149 458 150 459 151C460 152 463 153 465 155C468 157 471 158 471 159C473 160 475 161 485 167C488 169 490 170 490 170C490 171 492 172 494 173C495 174 497 175 498 175C498 175 500 177 502 178C504 179 509 182 513 184C516 187 520 189 520 189C520 189 520 188 520 182L520 176L518 175C517 174 515 172 513 172C511 170 498 161 494 159C491 157 483 151 477 147C474 146 471 143 470 143C469 142 465 139 461 137C458 134 454 132 454 132C453 131 448 128 442 124C436 120 430 116 430 116C429 115 427 114 424 112C422 110 419 108 417 108C414 106 400 96 394 92C391 90 389 89 389 88C386 87 378 82 378 81C377 81 352 64 351 64C351 63 345 60 339 55L328 48L326 49C326 49 323 51 321 52C319 53 316 54 316 55C315 55 314 56 312 57C311 57 309 58 308 59C308 59 306 60 304 61C303 62 301 63 300 64C299 64 298 65 298 65C297 65 296 66 294 67C293 68 290 69 289 69C288 70 287 71 286 71C285 72 282 73 280 74C278 76 277 76 276 77C276 77 269 81 265 83C264 84 262 84 262 85C261 85 259 86 255 88C254 89 251 91 250 92C248 92 245 94 244 95C242 95 240 97 238 98C237 98 235 100 234 100C233 101 231 102 230 102C228 103 226 104 225 105C224 106 222 107 222 107C221 107 219 108 218 109C216 110 214 111 212 112C210 113 209 114 209 114C209 114 208 115 206 116C205 116 204 117 204 117C203 117 202 118 200 119C198 120 196 121 196 121C196 121 195 122 195 122C194 122 188 126 187 126C187 126 186 126 186 127C186 127 176 132 172 134C171 135 170 136 169 136C169 136 167 137 166 138C165 138 163 140 162 140C161 141 160 141 160 141C160 141 159 141 159 142C158 142 156 143 155 144C153 145 152 146 152 146C150 147 149 148 148 151C144 157 143 161 141 171C140 176 139 182 139 191C139 196 139 201 139 203C140 204 140 206 140 207C140 211 142 219 144 224C144 228 147 236 148 237C148 238 148 238 148 238C148 238 148 239 148 240C149 240 150 242 150 244C151 246 152 248 153 250C154 251 154 253 155 254C155 255 155 255 156 255C157 255 158 254 158 254C159 254 163 252 163 252C164 252 165 252 166 251C167 250 171 249 175 247C178 246 182 244 182 244C188 242 203 236 209 233C212 232 216 230 219 229C222 228 225 226 227 226C228 225 230 224 231 224C232 224 234 223 235 222C236 222 239 221 241 220C246 218 255 214 262 211C267 209 268 209 270 208C270 208 272 207 274 206C276 206 277 205 278 204C278 204 279 204 279 204C279 204 280 204 281 203C283 202 284 202 285 201C287 201 288 200 290 200C290 199 292 199 293 198C295 198 297 197 298 196C299 196 300 195 301 195C301 195 302 195 303 194C305 193 311 191 311 191C311 191 312 190 313 190C314 189 317 188 319 188C321 187 324 186 325 185C327 184 328 184 329 184C329 184 334 186 339 188C352 193 354 194 358 195C361 196 365 198 367 199C369 199 371 200 372 201C373 201 373 201 374 201C374 202 375 202 376 202C378 203 379 203 380 204C380 204 382 204 383 205C385 206 388 207 390 208C393 209 403 212 411 216C413 216 415 217 416 218C416 218 418 218 419 219C421 220 422 220 422 220C422 220 423 220 423 220C424 221 431 224 438 226C439 227 442 228 443 228C444 228 446 229 448 230C450 231 453 232 455 233C457 233 460 234 461 235C463 236 465 236 466 237C467 238 470 238 471 239C472 239 474 240 476 241C479 242 480 242 482 243C483 244 484 244 484 244C484 244 485 244 485 244C486 245 487 245 490 246C491 247 493 247 494 248C496 248 498 249 499 250C500 250 503 251 504 252C506 252 508 253 510 254C512 255 514 256 516 256C519 258 520 258 520 257Z"/></svg>`;
function obLogo(k){const a=obLogo.k!==k;obLogo.k=k;return `<span class="oblogo ${a?'':'still'}" role="img" aria-label="StudyFlow"><i class="oblsh"></i>${OBL_SVG}</span>`}
// The logo shows on the first intro page only; the other pages keep just Back (and Skip).
function obHead(back,k,right=''){return `<div class="obhd">${back?obBk(back):'<i></i>'}${k==='intro0'?obLogo(k):'<i></i>'}${right||'<i></i>'}</div>`}
// Back button for the start-up screens (top left, same on every step).
const obBk=a=>`<button class="ibtn obbk" data-act="${a}" aria-label="Back">${ic('back',18)}</button>`;
function nameScreen(){
 return `<div style="padding-top:8px">${obHead('nameback','name')}<h1 class="in">What should we call you?</h1><p class="mute in">Just your first name. It stays on your phone.</p>
 <label class="fld in" style="margin-top:16px">${ic('user',20)}<span style="flex:1"><small>First name</small><input id="nm" autocomplete="given-name" maxlength="24" placeholder="e.g. Ama" value="${esc(D.name||'')}" style="width:100%;border:0;background:none;font:600 17px Manrope,system-ui;color:var(--ink);outline:none"></span></label>
 <button class="pill full" style="margin-top:14px" data-act="name">Continue</button></div>`}

const SHSCORE=['Core Mathematics','English Language','Integrated Science','Social Studies'];
Object.assign(PROG,D.customProgs||{});
/* Senior High School: core subjects plus each programme's electives (Ghana's SHS programmes). */
const SHS_CORE=['English Language','Core Mathematics','Integrated Science','Social Studies'];
const SHS_PROG={
 'General Science':[...SHS_CORE,'Elective Mathematics','Physics','Chemistry','Biology','ICT'],
 'General Arts':[...SHS_CORE,'Literature-in-English','Government','History','Economics','Geography','Christian Religious Studies','Islamic Religious Studies','French','Ghanaian Language','Elective Mathematics','ICT'],
 'Business':[...SHS_CORE,'Business Management','Financial Accounting','Cost Accounting','Economics','Elective Mathematics','ICT'],
 'Visual Arts':[...SHS_CORE,'General Knowledge in Art','Graphic Design','Picture Making','Sculpture','Textiles','Ceramics','Leatherwork','Basketry','ICT'],
 'Home Economics':[...SHS_CORE,'Management in Living','Food and Nutrition','Clothing and Textiles','General Knowledge in Art','Biology','Economics','ICT'],
 'Agricultural Science':[...SHS_CORE,'General Agriculture','Animal Husbandry','Crop Husbandry and Horticulture','Chemistry','Physics','Elective Mathematics','ICT'],
 'Technical':[...SHS_CORE,'Technical Drawing','Building Construction','Woodwork','Metalwork','Applied Electricity','Electronics','Auto Mechanics','Physics','Elective Mathematics','ICT']};
Object.keys(SHS_PROG).forEach(k=>{if(!PROG[k])PROG[k]=SHS_PROG[k]});
const SHS_ICON={'General Science':'','General Arts':'','Business':'','Visual Arts':'','Home Economics':'','Agricultural Science':'','Technical':''};
/* Who gets Donxy's AI: university students aged 18 and over. Senior High School students (and anyone under 18)
   use everything else: planner, timetable, focus, tasks, reminders, written notes, lessons, faith and quiet time. */
const isSHS=()=>D.level==='shs';
const aiOK=()=>D.adult===true&&!isSHS();
const canUse=()=>isSHS()||D.adult===true||D.adult===false&&D.level==='uni';
const termW=()=>isSHS()?'term':'semester';
const ALLSUBS=[...new Set([...Object.values(PROG).flat(),...CORE,...Object.values(SHS_PROG).flat()])].sort();
// Short names students type, so search finds the programme.
const PROG_ALIAS={'Computer Science':'cs comp sci compsci','Information Technology':'it ict','Electrical Engineering':'eee elect','Computer Engineering':'comp eng ce','Business Administration':'bba admin','Medicine':'mbchb doctor medical','Medical Laboratory Science':'mls lab','Physician Assistantship':'pa','Procurement and Supply Chain Management':'purchasing scm','Mass Communication':'journalism media','Human Resource Management':'hrm','Banking and Finance':'finance','Medical Imaging (Radiography)':'radiology xray','Electrical/Electronic Engineering (HND)':'electrical electronic','Mechanical Engineering (HND)':'mechanical','Fashion Design and Textiles':'fashion clothing','Hospitality Management':'hotel catering','Secretaryship and Management Studies':'sms secretary','Planning (Development/Urban)':'development planning urban','Geography and Regional Planning':'geography','Land Economy':'real estate','Information Studies':'library','Accounting':'accountancy','Agribusiness':'agric business','Agriculture':'agric','Nutrition and Dietetics':'dietetics','Theatre Arts':'drama'};
// "BSc Nursing", "HND Accountancy", "B.Tech in Comp Eng": drop degree words so the programme still matches.
const progKey=t=>' '+String(t).toLowerCase().replace(/[^a-z0-9&]+/g,' ').replace(/\b(bsc|b sc|ba|b a|btech|b tech|hnd|diploma|bachelor|bachelors|of|in|and|the|degree|programme|program|hons|mphil|msc|ma|level|100|200|300|400|year)\b/g,' ').replace(/\s+/g,' ').trim()+' ';
function progGroups(){const mine=Object.keys(D.customProgs||{});return (mine.length?[['Added by you',mine]]:[]).concat(isSHS()?[['Senior High School programmes',Object.keys(SHS_PROG)]]:PROG_GROUPS)}
function progFilter(v){const ws=progKey(v).trim().split(' ').filter(Boolean);let n=0;
  document.querySelectorAll('.plist .prow[data-prog]').forEach(b=>{const ok=!ws.length||ws.every(w=>b.dataset.name.includes(' '+w)||b.dataset.name.includes(w.length>3?w:' '+w+' '));b.style.display=ok?'':'none';if(ok)n++});
  document.querySelectorAll('.plist .pgh').forEach(h=>{let e=h.nextElementSibling,any=false;while(e&&!e.classList.contains('pgh')){if(e.dataset.prog&&e.style.display!=='none')any=true;e=e.nextElementSibling}h.style.display=any?'':'none'});
  const t=v.trim(),b=$('#progaddb'),none=$('.pnone');if(none)none.hidden=!(t&&!n);
  if(b)b.innerHTML=t.length>=3?`<span class="pe">${ic('plus',20)}</span><span><b>Add “${esc(t.slice(0,60))}” as my programme</b><small>Donxy will suggest its courses</small></span><em>›</em>`:`<span class="pe">${ic('pen',20)}</span><span><b>My programme isn't listed</b><small>Type its name in the search box to add it</small></span><em>›</em>`}
// A programme that isn't listed: Donxy names it properly and suggests its usual courses (offline: courses from similar programmes).
async function progAdd(q){
  const raw=q.replace(/\s+/g,' ').trim().slice(0,60),nice=raw.replace(/\b([a-z])/g,(m,c)=>c.toUpperCase());
  st.progPick=false;st.progOther=false;st.progBusy=nice;st.prog=null;render();
  let r=null;try{r=await progCourses(raw)}catch(e){}
  if(r&&r.name&&PROG[r.name]&&!(D.customProgs||{})[r.name]){st.progBusy=null;st.prog=r.name;render();notify('Found it',r.name+' is already on the list');return}
  const name=(r&&r.name)||nice,courses=(r&&r.courses&&r.courses.length?r.courses:progGuess(raw));
  st.progGuess=!(r&&r.ai);st.progBusy=null;
  if(!courses.length){st.progOther=true;render();notify('Add your courses','Type each course you take this semester');return}
  D.customProgs=Object.assign(D.customProgs||{},{[name]:courses});PROG[name]=courses;save();st.prog=name;render()}
async function progCourses(name){
  if(navigator.onLine)try{await dxSdk();
    for(const mdl of dxPlus()){if(DX_COOL[mdl]>Date.now())continue;
      try{const gc={temperature:0.2,maxOutputTokens:2048,responseMimeType:'application/json'};if(!DX.noThink)gc.thinkingConfig={thinkingLevel:'MINIMAL'};
        const md=dxModel(mdl,{generationConfig:gc},{timeout:20000});
        const t=(await md.generateContent(`A student at a university or technical university in Ghana typed this as their programme of study: "${name.replace(/"/g,'')}".
Reply with JSON only: {"programme":"<the programme's usual full name in English, without BSc/BA/BTech/HND, Title Case>","courses":["<8 to 12 core courses students of this programme take in their first years at Ghanaian universities, short official-style course titles>"]}
If it is not a real programme of study, reply {"programme":"","courses":[]}.`)).response.text();
        const j=JSON.parse(t.replace(/^```(json)?|```$/g,'').trim()),c=[...new Set((j.courses||[]).map(x=>String(x).replace(/\s+/g,' ').trim().slice(0,60)).filter(x=>x.length>2))].slice(0,12);
        const nm=String(j.programme||'').replace(/\s+/g,' ').trim().slice(0,60);
        const hit=nm&&Object.keys(PROG).find(k=>k.toLowerCase()===nm.toLowerCase());
        if(hit)return {name:hit,courses:PROG[hit],ai:1};if(c.length>=4)return {name:nm||null,courses:c,ai:1};if(j.courses&&!j.courses.length)return null}
      catch(e){if(/quota|429|resource_exhausted/i.test(String(e&&e.message)))DX_COOL[mdl]=Date.now()+60000}}}catch(e){}
  return null}
// Offline: borrow courses from the listed programmes whose names share the most words.
function progGuess(q){const ws=progKey(q).trim().split(' ').filter(w=>w.length>2);if(!ws.length)return [];
  const sc=Object.keys(PROG).map(k=>{const n=progKey(k+' '+(PROG_ALIAS[k]||''));return [k,ws.filter(w=>n.includes(' '+w)||n.includes(w.slice(0,5))).length]}).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  return sc.length?[...new Set(sc.slice(0,2).flatMap(x=>PROG[x[0]]))].slice(0,12):[]}
function setup(){
 const k=st.sstep,bar=`${obHead(st.editing?'editdone':k?'sback':'sback0','setup'+k+'|'+(st.prog||'')+(st.progPick?1:0))}<div class="row" style="gap:6px;margin:0 0 18px">${[0,1,2,3].map(i=>`<i style="flex:1;height:5px;border-radius:5px;background:${i<=k?'var(--violet)':'var(--line)'}"></i>`).join('')}</div>`;
 const nav=st.editing?`<button class="pill full" style="margin-top:20px" data-act="editdone">Done</button>`:`<div class="row" style="gap:8px;margin-top:20px">${k?`<button class="navbk" data-act="sback" aria-label="Back">${ic('back',20)}</button>`:''}<button class="pill" style="flex:1" data-act="${k<3?(k===1&&!D.classes.length?'ttlater':'snext'):'build'}">${k<3?(k===1&&!D.classes.length?'Skip for now':'Continue'):'Build my study plan'}</button></div>`;
 if(k===0){const has=n=>D.subs.includes(n),pg=st.prog;
  const row=(n,extra='')=>`<button class="crow ${has(n)?'on':''}" data-sub="${esc(n)}"><i>${has(n)?'✓':''}</i><span>${esc(n)}</span>${extra}</button>`;
  const addBox=`<div class="glass row" style="margin-top:12px;padding:6px 6px 6px 14px;border-radius:99px;gap:8px">${ic('plus',18)}<input id="subq" placeholder="Type a ${isSHS()?'subject':'course'} that isn't listed" autocomplete="off" style="flex:1;border:0;background:none;font:16px Manrope,system-ui;color:var(--ink);outline:none"><button class="pill sm" data-act="addsub">Add</button></div><div id="subres"></div>`;
  const cnt=D.subs.length;
  // Step A: what do you study? One tap on a programme (or "not listed").
  if(((!pg&&!st.progOther&&!cnt)||st.progPick)&&!st.progBusy){
   return bar+`<h1>What do you study?</h1><p class="mute">Pick your programme. You'll tick your ${isSHS()?'subjects':'courses'} next.</p>
   <div class="glass row" style="margin-top:14px;padding:8px 14px;border-radius:99px;gap:8px">${ic('search',18)}<input id="progq" placeholder="Search programmes" autocomplete="off" style="flex:1;border:0;background:none;font:16px Manrope,system-ui;color:var(--ink);outline:none"></div>
   <div class="plist">${progGroups().map(([g,ns])=>`<div class="pgh">${esc(g)}</div>`+ns.map(n=>`<button class="prow" data-prog="${esc(n)}" data-name="${esc(progKey(n+' '+(PROG_ALIAS[n]||'')))}"><span class="pe pin">${esc(n.replace(/[^A-Za-z ]/g,' ').split(/\s+/).filter(w=>w&&!/^(and|of|in|the|with|for)$/i.test(w)).slice(0,2).map(w=>w[0].toUpperCase()).join(''))}</span><span><b>${esc(n)}</b><small>${PROG[n].length} courses${D.customProgs&&D.customProgs[n]?' · added by you':''}</small></span><em>›</em></button>`).join('')).join('')}
   <div class="pnone mute" hidden>No programme matches that yet.</div>
   <button class="prow other" id="progaddb" data-act="progother" data-name="other not listed"><span class="pe">${ic('pen',20)}</span><span><b>My programme isn't listed</b><small>Type its name in the search box to add it</small></span><em>›</em></button></div>`+nav}
  // Step B: tick your courses (checklist), add any that are missing.
  if(st.progBusy)return bar+`<h1>Tick your ${isSHS()?'subjects':'courses'}</h1><p class="mute">${esc(st.progBusy)}</p><div class="card in pbusy"><span class="spin"></span><div><b>Donxy is finding the courses</b><small class="mute">Usually takes a few seconds.</small></div></div>`;
  const list=pg?PROG[pg]||[]:[],extra=D.subs.filter(n=>!list.includes(n));
  const core=CORE.filter(x=>!list.includes(x)&&!extra.includes(x));
  return bar+`<h1>Tick your ${isSHS()?'subjects':'courses'}</h1><p class="mute">${pg?`${esc(pg)} · tap each ${isSHS()?'subject':'course'} you're taking this ${termW()}.`:`Add the ${isSHS()?'subjects':'courses'} you're taking this ${termW()}.`}</p>${pg&&D.customProgs&&D.customProgs[pg]?`<div class="pnote">${st.progGuess?'Offline, so these come from similar programmes.':'Donxy suggested these courses.'} Tick the ones you take and type any that are missing.</div>`:''}
   <div class="row" style="justify-content:space-between;margin:10px 0 2px"><button class="lnk" data-act="progchange">${pg?'Change programme':'Pick a programme instead'}</button>${pg?`<button class="lnk" data-addall="prog">Select all</button>`:''}</div>
   ${list.length?`<div class="clist">${list.map(n=>row(n)).join('')}</div>`:''}
   ${extra.length?`<h2>${pg?'Also added':'Your courses'}</h2><div class="clist">${extra.map(n=>row(n,'<em>✕</em>')).join('')}</div>`:''}
   ${addBox}
   ${core.length&&!isSHS()?`<details class="cmore"><summary>University-wide courses (Communication Skills and more)</summary><div class="clist">${core.map(n=>row(n)).join('')}</div></details>`:''}
   ${nav.replace('>Continue<',`>${cnt?`Continue with ${cnt} course${cnt>1?'s':''}`:'Continue'}<`)}`}
 if(k===1)return bar+(aiOK()?`<h1>Your lecture timetable</h1><p class="mute">Upload your timetable and Donxy reads it for you, or add each class below.</p>${ttUpCard()}`:`<h1>Your class timetable</h1><p class="mute">Add each class below. Pick the days, then the times.</p>`)+`${classForm()}
  ${D.classes.length?`<h2>Added (${D.classes.length})</h2>${classList()}`:`<button class="card row in" style="text-align:left;margin-top:14px;width:100%;gap:12px" data-act="ttlater"><span class="tile" style="background:#FFE6D6;color:#B5531B">${ic('clock',20)}</span><div><b>Add it later</b><div class="mute" style="font-size:13px">Skip for now. Add classes any time from Plan.</div></div></button>`}${olCard('setup')}`+nav;
 if(k===2)return bar+`<h1>When do you study?</h1><p class="mute">Set each day your own way, or keep a day free. StudyFlow only plans study inside these hours.</p>
  <h2>Faith and quiet time</h2><p class="mute" style="font-size:13px;margin:-4px 0 8px">A short verse each day from your faith's holy book, and study time planned around church or prayer. Skip it if you prefer.</p>
  ${faithChips()}${qtOn()?`<div class="chips" style="flex-wrap:wrap;margin-top:8px">`:'<div hidden>'}<button class="chip ${D.qt.on?'':'on'}" data-qts="off">Not now</button>${['05:00','06:00','21:00'].map(t=>`<button class="chip ${D.qt.on&&D.qt.time===t?'on':''}" data-qts="${t}">${t12s(t)}</button>`).join('')}<button class="chip ${D.qt.on&&!['05:00','06:00','21:00'].includes(D.qt.time)?'on':''}" data-act="qtpick">${D.qt.on&&!['05:00','06:00','21:00'].includes(D.qt.time)?t12s(D.qt.time)+' ✎':'Other time'}</button></div>
  <h2>Your study hours</h2>
  ${hoursEditor()}
  <h2>Session length</h2>${sessSeg()}`+nav;
 // Step 4: make it yours. Light or dark, and a style. Changes show straight away.
 const dmo=[[1,'','Light','Bright and clean','linear-gradient(160deg,#FFFFFF,#EFE8FF)','#1C1530'],[2,'','Dark','Easy on the eyes at night','linear-gradient(160deg,#241B45,#120D24)','#F3EEFF'],[0,'','Follow phone','Switches with your phone','linear-gradient(135deg,#FFFFFF 50%,#1A1433 50%)','#7C5CF0']];
 return bar+`<h1>Make it yours</h1><p class="mute">Choose how StudyFlow looks. You can change this any time in Me › Appearance.</p>
  <h2>Light or dark</h2><div class="sdm">${dmo.map(([i,e,n,dsc,bg,fg])=>`<button class="${D.dm===i?'on':''}" data-dm="${i}"><span class="sdm-p" style="background:${bg}"><i style="background:${fg}"></i><i style="background:${fg};width:60%"></i></span><b>${n}</b><small>${dsc}</small></button>`).join('')}</div>
  <h2>Style</h2><div class="styles">${STYLES.map(([k2,n,dsc,bg,card,dot])=>`<button class="card ${D.mode===k2?'on':''}" data-mode="${k2}"><div class="sw" style="${bg}"><i style="${card}"></i><b style="${dot}"></b></div><b>${n}</b><span class="mute" style="font-size:12px">${dsc}</span></button>`).join('')}</div>
  <div class="set in" style="margin-top:12px"><button data-act="ambtog"><span style="display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:2px">Moving background<small class="mute" style="font-size:12px;font-weight:600">Soft colours that follow your finger</small></span><span class="tog ${D.calm?'':'on'}"></span></button></div>`+nav
}
function classForm(){
 const opts=D.subs.map(s=>`<option>${esc(s)}</option>`).join('');
 return `<div class="card in" style="margin-top:14px;padding:14px">
  <small class="mute" style="font-weight:700">Days</small><div class="chips" style="margin:6px 0 10px">${DAYS.map((d,i)=>`<button class="chip ${st.ttDays.includes(i)?'on':''}" data-ttday="${i}" style="padding:8px 11px">${d}</button>`).join('')}</div>
  <div class="row" style="gap:8px"><label class="fld" style="flex:1;margin:0"><span style="flex:1"><small>Subject</small>${D.subs.length?`<select id="csub" style="width:100%;border:0;background:none;font:600 15px Manrope,system-ui;color:var(--ink)">${opts}</select>`:`<input id="csub" placeholder="Maths" style="width:100%;border:0;background:none;font:600 15px Manrope,system-ui;color:var(--ink);outline:none">`}</span></label></div>
  <div class="row" style="gap:8px;margin-top:8px"><label class="fld" style="flex:1;margin:0"><span><small>Starts</small><input type="time" id="cs" value="${st.lastEnd||'08:00'}"></span></label><label class="fld" style="flex:1;margin:0"><span><small>Ends</small><input type="time" id="ce" value="${hm(toM(st.lastEnd||'08:00')+60)}"></span></label></div>
  <label class="fld" style="margin:8px 0 0"><span style="flex:1"><small>Room (optional)</small><input id="croom" placeholder="Room 12" style="width:100%;border:0;background:none;font:600 15px Manrope,system-ui;color:var(--ink);outline:none"></span></label>
  <button class="pill full" style="margin-top:12px" data-act="addclass">${ic('plus',16)} Add class</button></div>`}
function classList(){return DAYS.map((d,i)=>{const cs=classesOn(i);if(!cs.length)return '';
 return `<div class="mute" style="font-size:12px;font-weight:800;margin:10px 0 4px">${DAYL[i]}</div>`+cs.map(c=>`<div class="card row in" style="padding:10px 12px;margin-bottom:6px;gap:10px">${sico(c.sub)}<div style="flex:1"><b style="font-size:14px">${esc(c.sub)}</b><div class="mute" style="font-size:12px">${t12s(c.s)} to ${t12s(c.e)}${c.room?' · '+esc(c.room):''}</div></div><button class="ibtn" data-delclass="${c.id}" aria-label="Remove class">✕</button></div>`).join('')}).join('')}

// Building the plan: Donxy (or the StudyFlow logo when Donxy is off) above a glass card that ticks off each step.
const BSTEPS=['Reading your classes','Finding your free time','Giving weaker subjects more time','Adding breaks and reminders'];
function building(){const ai=aiOK();
 return `<div class="bld"><div class="bld-dx ${ai?'':'logo'}">${ai?DONXY():OBL_SVG}</div><i class="bld-sh"></i>
  <h1 id="bhd">Building your week</h1><p class="mute">${ai?'Donxy is planning':'StudyFlow is planning'} your study sessions around your classes and free time.</p>
  <div class="bld-card"><div class="bld-bar"><i></i></div><ul>${BSTEPS.map((t,i)=>`<li class="${i?'':'now'}" data-bs="${i}"><span class="bs-d"><i></i></span>${t}</li>`).join('')}</ul></div></div>`}

/* =====================================================================
   HOME
   ===================================================================== */
// "Good morning" until 12, "Good afternoon" until 17, then "Good evening".
const greetWord=d=>{if(window.FEST)return window.FEST.hi;const h=d.getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};
// The + beside the profile picture: the things students add most, in one place.
function quickAdd(){sheet(`<b class="shtt">Add</b><div class="set qadd">${[
 ['qzpick','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4M12 16.8h.01"/></svg>','','Quiz me','15 timed questions on a course'],
 ...(aiOK()?[['nrec2','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>','#FFE4EC','Record a lesson','Donxy writes the key notes for you']]:[]),
 ['addtask','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="m8.5 12 2.3 2.3 4.7-4.8"/></svg>','','Task or deadline','Homework, a test or an exam'],
 ['addcls2','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h2M12 14h2M8 17h2"/></svg>','','Class','Add a lecture to your timetable'],
 ...(aiOK()?[['slup','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12.5" rx="2.5"/><path d="M12 16.5V21M8.5 21h7M7.5 9h5M7.5 12h8"/></svg>','','Course slides','Donxy turns them into notes']]:[]),
 ['quickfocus','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2.5 1.5M10 2.5h4M12 2.5V6"/></svg>','','Focus session','Start studying now'],
 ['askdx','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/></svg>','','Ask Donxy','A question, a quiz or flashcards']
].map(([a,e,bg,t,d])=>`<button data-act="${a}"><span class="mi">${e}</span><span class="ml"><b>${t}</b><small>${d}</small></span><span class="v"><span class="chev">›</span></span></button>`).join('')}</div>`)}
function home(){if(st.nv)return notesScreen();if(st.sv)return slidesScreen();
 const now=new Date(),d=dIdx(now),cls=classesOn(d),pl=planDay(d),nx=nextSession(),C=2*Math.PI*34;
 const free=freeSlots(d).reduce((a,[s,e])=>a+e-s,0),key=todayStr(),stk=streak();
 const items=[...cls.map(c=>[toM(c.s),c.sub,'Class'+(c.room?' · '+c.room:'')]),...pl.map(x=>[x.s,x.sub,'Study · '+x.m+' min'+(D.done[key+'|'+x.s]?' · done ✓':'')])].sort((a,b)=>a[0]-b[0]).map(x=>[t12(x[0]),x[1],x[2]]);
 const v=QV()[qtToday()];
 return `<div class="row in" style="justify-content:space-between;margin-top:4px"><div><div class="hdate">${now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</div><div class="hgreet">${greetWord(now)},</div><h1 class="hname">${esc(D.name||'there')}</h1>
  <div class="nudge">${stk?`${stk}-day streak · Level ${level()}`:`Level ${level()} · ${D.xp} XP`}</div></div>
  <div class="hact"><button class="hfocus" data-act="quickfocus" aria-label="Start a focus session"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2.2 1.6M9.5 2.5h5"/></svg>Focus</button><button class="hplus" data-act="quickadd" aria-label="Add something">${ic('plus',20)}</button><button class="avr" data-tab="me" aria-label="You">${avHtml()}</button></div></div>
 ${installBanner()}${notesBanner()}
 <div class="askrow in"><button class="ask glass" data-tab="donxy"><span class="dxa" style="width:38px;height:38px">${DONXY()}</span>Ask Donxy anything…</button>${notesPill()}</div>${dxBanner('home')}
 ${nx?`<div class="next glass in">${festMark()||dayMark(subjMark(nx.sub,'atom'))}<div class="mute" style="font-weight:700">Up next · Study session</div><div class="big" style="margin:8px 0 4px;word-break:normal;overflow-wrap:normal;hyphens:manual;${nx.sub.length>24?'font-size:26px;line-height:1.1':nx.sub.length>14?'font-size:34px;line-height:1.05':''}">${esc(nx.sub)}</div><div class="mute">${t12(nx.s)} to ${t12(nx.s+nx.m)}</div>${upNextNotes(nx.sub)}
  <div class="cd"><svg viewBox="0 0 78 78"><circle cx="39" cy="39" r="34" stroke="rgba(255,255,255,.25)" stroke-width="6" fill="none"/><circle cx="39" cy="39" r="34" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*.3}"/></svg><b>${nx.m}<small>min</small></b></div>
  <div class="row" style="margin-top:16px;gap:8px"><button class="pill" data-focus="${esc(nx.sub)}|${nx.s}|${nx.m}">${ic('play',16)} Start focus</button></div></div>`
 :`<div class="next glass in">${festMark()||dayMark(D.subs.length?'sparkles':'rose')}<div class="mute" style="font-weight:700">${D.subs.length?'All done for today':'Let\'s get you set up'}</div><div class="big" style="margin:8px 0 4px;font-size:30px">${D.subs.length?'Nice work':'Add subjects'}</div><div class="mute">${D.subs.length?'Fancy a short extra session? Pick any subject.':'Add your subjects in Me to get a study plan.'}</div>
  <div class="row" style="margin-top:16px;gap:8px"><button class="pill" data-act="${D.subs.length?'quickfocus':'editsubs'}">${ic(D.subs.length?'play':'plus',16)} ${D.subs.length?'Quick focus':'Add subjects'}</button></div></div>`}
 ${D.subs.length?`<button class="qzcard in" data-act="qzpick"><span class="qzcard-ic">${ic('quiz',20)}</span><span class="qzcard-t"><b>Quiz me</b><small>Multiple choice or written · works offline</small></span><span class="qzcard-go">Start</span></button>`:''}
 ${slidesCard()}
 <div class="glass in sumc" style="margin-top:12px"><div><span class="mute" style="font-weight:700;font-size:12px">Today's classes</span><b>${cls.length}</b></div><div><span class="mute" style="font-weight:700;font-size:12px">Free study time</span><b>${Math.floor(free/60)}h ${free%60?pad(free%60)+'m':''}</b></div></div>
 ${qtOn()?`<button class="qtc qtmini in" data-act="qtopen"><span class="k">Quiet time${D.qt.on?' · '+t12s(D.qt.time):''}<span class="pl">${D.qt.last===key?'Done today':D.qt.set?'Open':'Set it up'}</span></span><div class="vt">“${esc(v[1])}”</div><div class="rf" style="margin-top:6px;font-size:13px">${v[0]}</div></button>`:''}
 <h2>Today <button data-tab="plan">Plan →</button></h2>
 ${items.length?`<div class="tl2 in">${items.map(([t,s,k])=>`<div class="r"><span class="tm">${t}</span><span class="dt2"></span><button class="ev" data-tab="plan">${sico(s)}<div><b>${esc(s)}</b><span>${esc(k)}</span></div></button></div>`).join('')}</div>`
  :`<div class="card in" style="padding:16px"><b>Nothing planned today</b><div class="mute" style="font-size:13px">${D.classes.length?'Rest, or start a quick focus session.':'Add your lecture timetable in Plan so StudyFlow can plan around it.'}</div></div>`}
 ${reminderCard()}
 ${dueSoon()}
 ${festCard()}
`}
function installBanner(){if(!IOS||STANDALONE)return '';return `<button class="card row in" style="width:100%;text-align:left;gap:12px;margin:12px 0 0;padding:12px 14px" data-act="install"><span class="tile" style="background:${CLC('#EFEAFF')};color:${CLC('#5B3BDB')}">${ic('dl',20)}</span><div style="flex:1"><b style="font-size:14px">Add StudyFlow to your Home Screen</b><div class="mute" style="font-size:12px">It opens full screen, like an app. 3 quick taps.</div></div></button>`}
function reminderCard(){if(!IOS&&!/android/i.test(navigator.userAgent))return '';
 return `<div class="card in" style="margin-top:14px;padding:14px 16px"><div class="row" style="gap:12px"><span class="tile" style="background:#FFE4F1;color:#B02A5E">${ic('bell',20)}</span><div style="flex:1"><b style="font-size:14px">Get reminders</b><div class="mute" style="font-size:12px">Add your classes, study sessions and quiet time to your phone's Calendar, with alerts.</div></div></div><button class="pill soft full" style="margin-top:10px" data-act="ics">Add to Calendar</button></div>`}
/* New semester: clears this semester's timetable (and, if chosen, its courses and finished tasks) so a new timetable
   can be set up. Notes, slides, Donxy chats, progress, XP and streaks are kept; the old timetable is saved in history. */
function semName(t){const d=new Date(t||Date.now()),y=d.getFullYear(),m=d.getMonth();return (m>=7?'First':m<=4?'Second':'Second')+' semester '+(m>=7?y+'/'+String(y+1).slice(2):(y-1)+'/'+String(y).slice(2))}
function newSemSheet(){const done=D.tasks.filter(t=>t.done).length;
  sheet(`<div class="nsem"><span class="nsemi">${ic('grad',20)}</span><b style="font-size:19px">Start a new ${termW()}?</b><p class="mute" style="font-size:13px;margin:6px 0 14px">This clears your school timetable and study plan so you can set up the new one. Your notes, slides, Donxy chats, progress and streak stay.</p>
   <label class="nsemo"><input type="checkbox" id="nsSubs"><span><b>Remove this semester's courses</b><small>${D.subs.length} course${D.subs.length===1?'':'s'}: new ones come from your new timetable</small></span></label>
   <label class="nsemo"><input type="checkbox" id="nsDone"><span><b>Clear finished tasks</b><small>${done} done · unfinished tasks stay</small></span></label>
   <p class="mute" style="font-size:12px;margin:10px 2px 14px">Your old timetable is saved as "${semName(D.semAt)}" in case you need it.</p>
   <button class="pill full" data-act="newsemgo">Clear and set up the new timetable</button><button class="pill soft full" style="margin-top:8px" data-act="closesheet">Not now</button></div>`)}
function newSemGo(){const subs=!!$('#nsSubs')?.checked,done=$('#nsDone')?.checked;
  (D.pastSem=D.pastSem||[]).push({name:semName(D.semAt),at:Date.now(),classes:D.classes,subs:D.subs.slice()});D.pastSem=D.pastSem.slice(-8);
  D.classes=[];if(subs)D.subs=[];if(done)D.tasks=D.tasks.filter(t=>!t.done);D.snap={};D.done={};D.semAt=Date.now();save();closeSheet();
  st.stage='setup';st.sstep=subs?1:1;st.editing=true;render();view.scrollTop=0;notify('New semester','Upload your new timetable and Donxy will set everything up.')}
function dueSoon(){const t=D.tasks.filter(x=>!x.done).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,3);
 const ev=(D.rems||[]).filter(r=>!r.done&&!r.tid&&r.date>=todayStr()&&daysLeft(r.date)<=7).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,2);if(!t.length&&!ev.length)return '';
 return `<h2>Due soon <button data-act="totasks">All tasks →</button></h2>`+t.map(taskRow).join('')+ev.map(r=>`<button class="card row in remrow" data-act="remnote" data-nid="${r.nid}"><span class="tile">${RK[r.kind][0]}</span><div style="flex:1;text-align:left"><b>${esc(r.title)}</b><small>${rWhen(r)}</small></div></button>`).join('')}
function daysLeft(due){const a=new Date(todayStr()+'T00:00'),b=new Date(due+'T00:00');return Math.round((b-a)/864e5)}
function taskRow(x){const n=daysLeft(x.due);return `<div class="card row in" style="padding:12px 14px;margin-bottom:8px;gap:12px" data-lp="task" data-lpid="${x.id}"><button class="ibtn" data-taskdone="${x.id}" aria-label="Mark done" style="${x.done?'background:var(--violet);color:#fff':''}">${x.done?'✓':''}</button><div style="flex:1"><b style="font-size:14px;${x.done?'text-decoration:line-through;opacity:.6':''}">${esc(x.title)}</b><div class="mute" style="font-size:12px">${esc(x.sub||'')}${x.sub?' · ':''}due ${new Date(x.due+'T00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}</div></div>${x.done?'':`<span class="left" style="font-size:12px;font-weight:800">${n<0?'Late':n===0?'Today':n+' day'+(n>1?'s':'')}</span>`}</div>`}
/* The developer's profile card: shown in the chat when a student asks who made StudyFlow. Contact is by link only. */
function devProfile(){return `<div class="dvp"><div class="dvp-bn"><i></i><i></i><i></i><span>Meet the creator</span></div>
 <button class="dvp-ph" data-act="devphoto" aria-label="See Donxy's photo"><img src="media/dev.jpg" alt="Edward Arthur Frimpong (Donxy)" loading="lazy"><b aria-hidden="true">✓</b></button>
 <div class="dvp-t"><b>Edward Arthur Frimpong</b><small>“Donxy” · Founder of Donxy Tech</small><small>Creator of StudyFlow</small></div>
 <p>Turning ideas into apps and designs that make student life easier.</p>
 <div class="dvp-tags"><span>Donxy Tech</span><span>App developer</span><span>Graphic designer</span><span>Donxy Graphics</span><span>Entrepreneur</span></div>
 <div class="dvp-b"><a href="https://wa.me/233537436423?text=Hi%20Donxy%2C%20I%27m%20using%20StudyFlow%20and%E2%80%A6" target="_blank" rel="noopener">WhatsApp</a><a href="tel:+233537436423">Call</a></div></div>`}
function devPhoto(){const o=document.createElement('div');o.className='dvp-view';o.innerHTML=`<img src="media/dev-full.jpg" alt="Edward Arthur Frimpong (Donxy)"><div><b>Edward Arthur Frimpong</b><small>Founder of Donxy Tech · Creator of StudyFlow</small></div><button aria-label="Close">✕</button>`;
 o.onclick=()=>{o.classList.add('out');setTimeout(()=>o.remove(),220)};$('#screen').appendChild(o)}
function devCard(){return `<div class="card in" style="margin-top:16px"><div class="row" style="gap:12px"><img src="media/dev.jpg" alt="Donxy" style="width:46px;height:46px;border-radius:50%;object-fit:cover;flex:none"><div><b style="font-size:14px">Contact the developer</b><div class="mute" style="font-size:12px">Donxy, Donxy Tech · ideas, problems or questions</div></div></div><div class="row" style="gap:8px;margin-top:10px"><a class="pill soft" style="flex:1;justify-content:center;text-decoration:none" href="tel:+233537436423">Call</a><a class="pill soft" style="flex:1;justify-content:center;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/233537436423?text=Hi%20Donxy%2C%20I%27m%20using%20StudyFlow%20and%E2%80%A6">WhatsApp</a></div></div>`}

/* =====================================================================
   PLAN
   ===================================================================== */
function planScreen(){
 if(st.addcls)return `<div class="row" style="margin-top:4px;gap:10px"><button class="ibtn" data-act="closeadd" aria-label="Back">${ic('back',18)}</button><h1 style="margin:0;font-size:26px">School timetable</h1></div>${ttUpCard()}${classForm()}${D.classes.length?`<h2>Your classes</h2>${classList()}`:''}`;
 if(st.pd==null)st.pd=0;const T0=new Date();T0.setHours(0,0,0,0);const sel=new Date(T0.getTime()+st.pd*864e5),d=dIdx(sel),selS=todayStr(sel),start=6*60,end=23*60,px=1.1;
 const items=[...classesOn(d).map(c=>({k:'cls',s:toM(c.s),m:toM(c.e)-toM(c.s),sub:c.sub,room:c.room})),...(st.pd===0?planDay(d):planFresh(d)).map(x=>({k:'stu',...x}))];
 const today=st.pd===0,nowM=new Date().getHours()*60+new Date().getMinutes(),hol=calOn(selS),isHol=hol.some(x=>x.type==='h');
 const all5=D.faith==='muslim'?Object.entries(salahTimes(sel)):[],pray=(D.salah||'all')==='all'?all5.filter(([,v])=>v>=start&&v<end):[];
 return `<div class="row" style="justify-content:space-between;margin-top:4px"><div><div class="mute" style="font-weight:700">${st.pd===0?'Today':sel.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}</div><h1>Plan</h1></div><div class="row" style="gap:8px"><button class="pill sm pfocus" data-act="quickfocus" aria-label="Start a focus session"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2.2 1.6M9.5 2.5h5"/></svg> Focus</button><button class="pill sm" data-act="${st.ptab==='tasks'?'addtask':'addcls'}">${ic('plus',14)} ${st.ptab==='tasks'?'Task':'Class'}</button></div></div>
 <div class="seg" style="margin:10px 0 2px">${[['time','Timetable'],['tasks','Tasks and deadlines']].map(([k,n])=>`<span class="${st.ptab===k?'on':''}" data-ptab="${k}" role="button" tabindex="0">${n}</span>`).join('')}</div>
 ${st.ptab==='tasks'?tasksView():`
 ${!D.classes.length?`<div class="card in" style="margin:10px 0 4px"><b style="font-size:14px">Add your lecture timetable</b><div class="mute" style="font-size:12px">StudyFlow then plans study time around your classes.</div><div class="row" style="gap:8px;margin-top:10px"><button class="pill" style="flex:1;justify-content:center" data-act="ttup">Upload timetable</button><button class="pill soft" data-act="addcls">Type it in</button></div></div>`:''}
 ${olCard('plan')}
 ${qtOn()?`<button class="qtrow in" data-act="qtopen"><i class="qs"></i><span><b>${D.qt.on?'Quiet time · '+t12s(D.qt.time)+' every day':'Quiet time'}</b><small>${D.qt.on?"Today's verse is ready":'Set a time for a daily '+(isMus()?'Qur\'an':'Bible')+' verse'}</small></span><em>${D.qt.on?'Open':'Set up'}</em></button>`:''}
 <div class="pdates" id="pdates">${Array.from({length:42},(_,k)=>{const dt=new Date(T0.getTime()+k*864e5),ds=todayStr(dt),w=dIdx(dt),h=calOn(ds),m=dt.getDate()===1||k===0?dt.toLocaleDateString('en-GB',{month:'short'}):'';return `<button data-pd="${k}" class="${st.pd===k?'on':''} ${h.some(x=>x.type==='h')?'hol':h.length?'spc':''}">${m?`<i class="pm">${m}</i>`:''}${k===0?'Today':DAYS[w].slice(0,3)}<b>${dt.getDate()}</b>${h.length?'<span class="dt he"></span>':classesOn(w).length?'<span class="dt"></span>':'<span class="dt off"></span>'}</button>`}).join('')}</div>
 ${hol.map(x=>`<div class="hcard ${x.type==='h'?'h':'s'} in"><span><b>${esc(x.name)}</b><small>${x.type==='h'?'Public holiday'+(x.est?' · date to be confirmed':'')+' · lectures may not hold':'Special day'}</small><p>${esc(x.msg)}</p></span></div>`).join('')}
 ${items.length?`<div class="plegend"><span><i class="lc"></i>School class</span><span><i class="ls"></i>Personal study</span><span><i class="lp"></i>Class prep</span></div>`:''}
 ${all5.length?`<div class="salrow in"><span></span>${all5.map(([k,v])=>`<span class="${nowM<v&&today?'nx':''}"><b>${SALAH_N[k]}</b>${t12(v)}</span>`).join('')}</div>`:''}
 ${items.length?`<div class="tl" style="height:${(end-start)*px+10}px">${Array.from({length:17},(_,h)=>`<div class="hr" style="top:${h*60*px}px">${(h+6)%12||12} ${h+6<12?'AM':'PM'}</div>`).join('')}${pray.map(([k,v])=>`<div class="pband" style="top:${(v-5-start)*px+8}px;height:${30*px}px"><span> ${SALAH_N[k]} · ${t12(v)}</span></div>`).join('')}
  ${today&&nowM>=start&&nowM<=end?`<div class="nowline" style="top:${(nowM-start)*px+8}px"><span>${t12(nowM)}</span></div>`:''}
  ${items.map((b,n)=>{const top=(b.s-start)*px+8,h=Math.max(40,b.m*px-4),sm=h<50?' sm':'',c=col(b.sub),dn=D.done[selS+'|'+b.s],cur=today&&nowM>=b.s&&nowM<b.s+b.m,past=today&&nowM>=b.s+b.m,st2=(cur?' cur':'')+(past?' past':''),pr=cur?Math.round((nowM-b.s)/b.m*100):0;return b.k==='cls'?`<div class="blk cls${sm}${st2}${isHol?' holc':''}" style="top:${top}px;height:${h}px;--p:${pr};--i:${n}"><div><em class="btag"><u> CLASS</u></em><b>${esc(b.sub)}</b><span>${t12(b.s)} – ${t12(b.s+b.m)}${b.room?' · '+esc(b.room):''}${isHol?' · may not hold':''}</span></div></div>`
   :`<button class="blk${sm}${st2}${b.p?' prep':''}" data-focus="${esc(b.sub)}|${b.s}|${b.m}" style="top:${top}px;height:${h}px;background:${b.p?'#FFE9CC':c[0]};color:${b.p?'#A3560C':c[1]};--p:${pr};--i:${n}"><div>${b.p?`<em class="btag prep"><u> CLASS PREP · FOR TOMORROW</u></em>`:`<em class="btag stu"><u> PERSONAL STUDY</u></em>`}<b style="color:#251D3A">${esc(b.sub)}${dn?' ✓':''}</b><span>${t12(b.s)} – ${t12(b.s+b.m)}${b.p?` · before tomorrow's ${t12(toM(b.at))} class`:''}</span></div><span style="font-size:11px;font-weight:800">${cur?`<em class="nowtag">${b.s+b.m-nowM} min left</em>`:b.m+' min'}</span></button>`}).join('')}</div>`
  :`<div class="card in" style="padding:16px;margin-top:10px"><b>Free day</b><div class="mute" style="font-size:13px">${D.subs.length?'No classes or study planned. Check your study hours in Me.':'Add subjects in Me to get study sessions.'}</div></div>`}`}`}
setInterval(()=>{if(st.stage==='app'&&st.tab==='plan'&&!st.addcls&&!$('#sheet')?.classList.contains('show')&&!document.hidden){const y=view.scrollTop;render();view.scrollTop=y}},60000);
function dateOf(d){const t=new Date();t.setHours(0,0,0,0);t.setDate(t.getDate()+(d-dIdx(t)));return t}
const todayStrOf=d=>todayStr(dateOf(d));
function tasksView(){const open=D.tasks.filter(x=>!x.done).sort((a,b)=>a.due.localeCompare(b.due)),done=D.tasks.filter(x=>x.done).slice(-5);
 return (open.length?`<h2>To do</h2>${open.map(taskRow).join('')}`:`<div class="card in" style="padding:16px;margin-top:12px"><b>No tasks yet</b><div class="mute" style="font-size:13px">Add homework, tests and exams so you never miss a deadline.</div></div>`)+(done.length?`<h2>Done</h2>${done.map(taskRow).join('')}`:'')}
function taskSheet(){const opts=D.subs.map(s=>`<option>${esc(s)}</option>`).join('');const t=new Date();t.setDate(t.getDate()+3);
 sheet(`<b style="font-size:18px">New task</b>
 <label class="fld" style="margin-top:12px"><span style="flex:1"><small>What is it?</small><input id="tt" placeholder="Physics homework" style="width:100%;border:0;background:none;font:600 16px Manrope,system-ui;color:var(--ink);outline:none"></span></label>
 ${D.subs.length?`<label class="fld"><span style="flex:1"><small>Subject</small><select id="tsub" style="width:100%;border:0;background:none;font:600 15px Manrope,system-ui;color:var(--ink)"><option value="">None</option>${opts}</select></span></label>`:''}
 <label class="fld"><span style="flex:1"><small>Due</small><input type="date" id="tdue" value="${todayStr(t)}"></span></label>
 <button class="pill full" style="margin-top:8px" data-act="savetask">Add task</button>`)}

/* =====================================================================
   FOCUS
   ===================================================================== */
let ftimer=null;
/* Focus: a clean ring timer. Tap the ring to start or pause; pick a length before starting. */
const FR=108,FC=2*Math.PI*FR;
const FTIPS=['Put your phone face down and keep StudyFlow open.','Have water nearby before you start.','Stuck? Write the question down and ask Donxy after.','Close other tabs. One thing at a time.','Explain it out loud as if teaching a friend.'];
function fGeo(f){const done=Math.min(1,Math.max(0,1-f.left/(f.m*60))),a=done*2*Math.PI;return {done,x:130+FR*Math.cos(a),y:130+FR*Math.sin(a)}}
function focusScreen(){const f=st.focus,g=fGeo(f),fresh=!ftimer&&f.left===f.m*60,state=ftimer?'Focusing':fresh?'Tap to start':'Paused';
 if(f.tip==null)f.tip=Math.floor(Math.random()*FTIPS.length);
 const today=Object.keys(D.done).filter(k=>k.startsWith(todayStr())).length*(D.sessLen||45);
 const ticks=Array.from({length:60},(_,i)=>{const a=i/60*2*Math.PI,r1=124,r2=i%5?128:131;return `<line class="ftk${i/60<g.done?' on':''}" data-i="${i}" x1="${130+r1*Math.cos(a)}" y1="${130+r1*Math.sin(a)}" x2="${130+r2*Math.cos(a)}" y2="${130+r2*Math.sin(a)}"/>`}).join('');
 return `<div class="focus fz ${ftimer?'run':fresh?'fresh':'paused'}"><div class="fzin">
 <div class="fzh"><button class="ibtn" data-act="fexit" aria-label="Back">${ic('back',18)}</button><div><small>Focus session</small><b>${esc(f.sub)}</b></div><span style="width:34px"></span></div>
 <button class="fring" data-act="fpause" aria-label="${ftimer?'Pause':'Start'} the timer"><span class="fhalo"></span>
  <svg viewBox="0 0 260 260"><defs><linearGradient id="fgr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${CLC('#8E6BFF')}"/><stop offset="1" stop-color="${CLC('#E64FB0')}"/></linearGradient></defs>
   <g class="ftks">${ticks}</g><circle cx="130" cy="130" r="${FR}" class="ftrack"/>
   <circle id="arc" cx="130" cy="130" r="${FR}" class="farc" stroke-dasharray="${FC}" stroke-dashoffset="${FC*(1-g.done)}"/>
   <circle id="fknob" cx="${g.x}" cy="${g.y}" r="9" class="fknob"/></svg>
  <span class="fmid"><strong id="ftime">${Math.floor(f.left/60)}:${pad(f.left%60)}</strong><em>${ftimer?'<i></i>':''}${state}</em></span></button>
 ${fresh?`<div class="fdur" role="group" aria-label="Session length">${[25,45,60,90].map(m=>`<button class="${f.m===m?'on':''}" data-fdur="${m}">${m}<small>min</small></button>`).join('')}</div>`:`<div class="fstats"><div><small>Ends at</small><b id="fend">${ftimer?t12(new Date(f.endsAt).getHours()*60+new Date(f.endsAt).getMinutes()):'Paused'}</b></div><div><small>Done</small><b id="fpct">${Math.round(g.done*100)}%</b></div><div><small>Today</small><b>${today} min</b></div></div>`}
 <div class="ctrls fzc"><button class="cbtn" data-act="freset" aria-label="Restart">${ic('reset',20)}</button><button class="cbtn big" data-act="fpause" aria-label="${ftimer?'Pause':'Start'}">${ic(ftimer?'pause':'play',28,2.4)}</button><button class="cbtn" data-act="fdone" aria-label="Finish">${ic('stop',20)}</button></div>
 <div class="ftip2"><span>${ic('info',20)}</span>${FTIPS[f.tip]}</div>
 <div style="margin-top:auto"><button class="pill full" data-act="fdone">Finish session</button></div></div></div>`}
function startFocus(sub,s,m){st.focus={sub,s,m,left:m*60,started:Date.now(),endsAt:null};st.stage='focus';render()}
function ftick(){const f=st.focus;if(!f||!f.endsAt)return;f.left=Math.max(0,Math.round((f.endsAt-Date.now())/1000));
 const t=$('#ftime');if(t){t.textContent=Math.floor(f.left/60)+':'+pad(f.left%60);const g=fGeo(f);$('#arc').style.strokeDashoffset=FC*(1-g.done);
  const k=$('#fknob');if(k){k.setAttribute('cx',g.x);k.setAttribute('cy',g.y)}const p=$('#fpct');if(p)p.textContent=Math.round(g.done*100)+'%';
  document.querySelectorAll('.ftk').forEach(l=>l.classList.toggle('on',+l.dataset.i/60<g.done))}
 if(f.left<=0){clearInterval(ftimer);ftimer=null;try{navigator.vibrate?.(300)}catch(e){}rateSheet()}}
function rateSheet(){sheet(`<b style="font-size:20px">How did ${esc(st.focus.sub)} go?</b><p class="mute" style="font-size:13px;margin:4px 0 14px">StudyFlow uses this to plan more time for what you find hard.</p>
 <div class="row" style="gap:8px">${[['hard','Hard','#FFE1E1'],['okay','Okay','#FFF0B8'],['easy','Easy','#DDF8EA']].map(([k,l,c])=>`<button class="card" style="flex:1;padding:16px 8px;text-align:center;background:${c}!important;color:#251D3A" data-rate="${k}"><b>${l}</b></button>`).join('')}</div>`)}
function finishFocus(rate){const f=st.focus;const ch={hard:2,okay:4,easy:6}[rate]||2;D.mastery[f.sub]=Math.max(0,Math.min(100,mast(f.sub)+ch));
 const mins=Math.round((f.m*60-f.left)/60),xp=Math.max(10,Math.round(mins*1.5));mLog(f.sub,{ses:1,min:mins});D.xp+=xp;markStudied();
 if(f.s!=null&&f.s>=0)D.done[todayStr()+'|'+f.s]=true;save();clearInterval(ftimer);ftimer=null;closeSheet();st.focus=null;st.stage='app';st.tab='home';render();confetti();notify('Session done · +'+xp+' XP',streak()+'-day streak. Keep it up!')}

/* =====================================================================
   LEARN: lessons open on YouTube, weakest subjects first
   ===================================================================== */
/* LEARN: lessons are found with YouTube search and play inside StudyFlow (YouTube's official embedded player).
   The web key only works on StudyFlow's own web address (website-restricted in Google Cloud). Empty = open YouTube instead. */
let YT_WEB_KEY=location.hostname.endsWith('github.io')?'AIzaSyB9xeJekZMOI402v1CzWYwXHGRCYjzzZq0':'';
const YT={cache:{}};
// Must match slug() in tools/build-lessons.mjs (the daily job that builds the shared lesson catalog).
const lessonSlug=q=>q.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,120);
// A small cache that survives restarts (localStorage), so a student re-opening lessons costs no YouTube searches.
const LC={get(k,maxAge){try{const all=JSON.parse(localStorage.getItem('sf-cache-'+k[0])||'{}'),e=all[k[1]];return e&&(Date.now()-e.t<maxAge)?e:null}catch(x){return null}},
  getStale(k){try{return JSON.parse(localStorage.getItem('sf-cache-'+k[0])||'{}')[k[1]]||null}catch(x){return null}},
  put(k,v,cap){try{const n='sf-cache-'+k[0];const all=JSON.parse(localStorage.getItem(n)||'{}');all[k[1]]={t:Date.now(),v};
    const keys=Object.keys(all);if(keys.length>cap)keys.sort((a,b)=>all[a].t-all[b].t).slice(0,keys.length-cap).forEach(x=>delete all[x]);localStorage.setItem(n,JSON.stringify(all))}catch(x){}}};
const YT_INFLIGHT={};
function ytSearch(q){ // one request per query at a time, even if tapped twice
  if(YT.cache[q])return Promise.resolve(YT.cache[q]);
  return YT_INFLIGHT[q]||(YT_INFLIGHT[q]=ytFetch(q).finally(()=>delete YT_INFLIGHT[q]));
}
async function ytFetch(q){
  const hit=LC.get(['yt',q],7*864e5);if(hit)return YT.cache[q]=hit.v;
  // 1. The shared catalog on StudyFlow's own site: no YouTube allowance used.
  try{const r=await fetch('lessons/'+lessonSlug(q)+'.json',{cache:'no-cache'});if(r.ok){const j=await r.json();if(j.items&&j.items.length){const it=ytRank(j.items);LC.put(['yt',q],it,60);return YT.cache[q]=it}}}catch(e){}
  // 2. Search YouTube directly (only for courses not in the catalog).
  const u='https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=15&safeSearch=strict&videoEmbeddable=true&videoSyndicated=true&relevanceLanguage=en&regionCode=GH&q='+encodeURIComponent(q)+'&key='+YT_WEB_KEY;
  let r;try{const c=new AbortController();setTimeout(()=>c.abort(),12000);r=await fetch(u,{signal:c.signal})}catch(e){r=null}
  if(!r||!r.ok){const old=LC.getStale(['yt',q]);if(old)return YT.cache[q]=old.v; // an older saved list beats an error
    if(!r)throw new Error('network');throw new Error(r.status===403?'Lessons have reached today\'s limit. Try again tomorrow.':'Couldn\'t load lessons ('+r.status+').')}
  const j=await r.json();const t=document.createElement('textarea');const dec=x=>{t.innerHTML=x;return t.value};
  const map=j2=>(j2.items||[]).filter(o=>o.id&&o.id.videoId).map(o=>({id:o.id.videoId,title:dec(o.snippet.title),ch:dec(o.snippet.channelTitle),d:dec(o.snippet.description||''),th:o.snippet.thumbnails.medium.url}));
  let raw=map(j);
  // Few African lecturers in the results? Ask once more for Ghanaian lessons on the same topic, and put them first.
  if(raw.filter(v=>AFR_RX.test(v.title+' '+v.ch+' '+v.d)).length<3){try{const c2=new AbortController();setTimeout(()=>c2.abort(),10000);
    const r2=await fetch(u.replace('maxResults=15','maxResults=10').replace('&q='+encodeURIComponent(q),'&q='+encodeURIComponent(q+' Ghana lecture')),{signal:c2.signal});
    if(r2.ok){const more=map(await r2.json()).filter(v=>AFR_RX.test(v.title+' '+v.ch+' '+v.d)&&!raw.some(x=>x.id===v.id));raw=more.concat(raw)}}catch(e){}}
  const items=ytRank(raw);
  LC.put(['yt',q],items,60);return YT.cache[q]=items;
}
async function openLessons(sub,q,label,auto){
  st.lv={sub,q:sub+' '+q,label,items:null,err:''};render();view.scrollTop=0;
  try{st.lv.items=await ytSearch(st.lv.q)}catch(e){st.lv.err=/fetch|network|load failed/i.test(String(e.message))?'Check your internet connection, then try again.':String(e.message||e)}
  // A topic from the course outline: play the best video for it straight away (Back shows the other choices).
  if(auto&&st.lv&&st.lv.items&&st.lv.items.length&&st.tab==='learn'){st.play=st.lv.items[0];render();return}
  if(st.lv&&st.tab==='learn')render();
}
function playVideo(v){st.play=v;render()}
function lessonList(){const L=st.lv;
  const vids=L.saved?D.savedVids:L.items;
  return `<div class="row" style="gap:12px;margin-top:4px"><button class="ibtn" data-act="lvback" aria-label="Back">${ic('back',18)}</button><div style="min-width:0"><b style="font-size:17px">${esc(L.saved?'Saved lessons':L.label)}</b><div class="mute" style="font-size:12px">${esc(L.saved?'Watch again any time':L.sub)}</div></div></div>
  ${L.err?`<div class="card in" style="margin-top:16px;padding:16px"><b>Lessons didn't load</b><div class="mute" style="font-size:13px">${esc(L.err)}</div><button class="pill soft full" style="margin-top:10px" data-act="lvretry">Try again</button></div>`
   :!vids?`<div class="vlist">${'<div class="vrow sk"><i></i><div><b></b><span></span></div></div>'.repeat(5)}</div>`
   :!vids.length?`<div class="card in" style="margin-top:16px;padding:16px"><b>${L.saved?'Nothing saved yet':'No lessons found'}</b><div class="mute" style="font-size:13px">${L.saved?'Tap ♡ on any lesson to keep it here.':'Try another button.'}</div></div>`
   :`<div class="vlist">${vids.map((v,k)=>`<div class="vrow in"><button class="vth" data-vplay="${k}" aria-label="Play ${esc(v.title)}"><img src="${v.th}" alt="" loading="lazy"><span class="pl">${ic('play',16)}</span></button><button class="vtx" data-vplay="${k}"><b>${esc(v.title)}</b><span>${esc(v.ch)}</span></button><button class="ib vsave ${D.savedVids.some(x=>x.id===v.id)?'on':''}" data-vsave="${k}" aria-label="Save lesson">${D.savedVids.some(x=>x.id===v.id)?'♥':'♡'}</button></div>`).join('')}</div>`}
  <p class="mute" style="font-size:12px;text-align:center;margin-top:14px">Lessons play here in StudyFlow. Safe Search is on.</p>`}
function player(){const v=st.play;
  return `<div class="vplayer"><div class="vbar"><button class="ibtn" data-act="vclose" aria-label="Close video">${ic('back',18)}</button><b>${esc(v.title)}</b></div>
  <div class="vframe"><iframe src="https://www.youtube-nocookie.com/embed/${v.id}?playsinline=1&rel=0&autoplay=1&modestbranding=1" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
  <div class="vmeta"><span class="mute">${esc(v.ch)}</span><button class="pill soft" data-act="vsavecur">${D.savedVids.some(x=>x.id===v.id)?'♥ Saved':'♡ Save for later'}</button></div>
  <p class="mute" style="font-size:12px;padding:0 20px">Tip: turn your phone sideways or tap ⛶ for full screen. Save a lesson to find it again in Learn.</p></div>`}
const short=x=>({'Core Mathematics':'Maths','Elective Mathematics':'E-Maths','English Language':'English','Integrated Science':'Science','Social Studies':'Social','Literature in English':'Literature','Business Management':'Business','Financial Accounting':'Accounting'}[x]||x);
/* Learn: one lit recommendation, quick links, then a clean card per course with four lesson types. */
// Lesson-type icons: one consistent 24px line set (2px strokes, round ends).
const LXI={start:'<circle cx="12" cy="12" r="8.5"/><path d="M10.2 8.8v6.4l5-3.2z" fill="currentColor" stroke-width="1.4"/>',
 core:'<path d="M3.5 6.2c2.6-1.5 5.6-1.5 8.5.6 2.9-2.1 5.9-2.1 8.5-.6v12.2c-2.6-1.4-5.6-1.4-8.5.6-2.9-2-5.9-2-8.5-.6z"/><path d="M12 6.8v12.3"/>',
 ex:'<path d="M4.5 19.5l1-4.1L15.8 5.1a2 2 0 0 1 2.9 0l.2.2a2 2 0 0 1 0 2.9L8.6 18.5z"/><path d="M13.8 7.1l3.1 3.1M4.5 19.5h6"/>',
 past:'<path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5z"/><path d="M14 3.5v5h5"/><path d="M10.3 12.3a1.9 1.9 0 1 1 2.6 1.8c-.6.3-.9.7-.9 1.3"/><path d="M12 17.6h.01" stroke-width="2.6"/>'};
const lxi=k=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${LXI[k]}</svg>`;
function lxRing(m,c,sz=44){const r=sz/2-4,C=2*Math.PI*r;return `<svg class="lx-ring" viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c[0]}" stroke-width="4"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c[1]}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-m/100)}" transform="rotate(-90 ${sz/2} ${sz/2})"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" fill="currentColor" font-size="${sz*.26}" font-weight="800">${m}%</text></svg>`}
function learn(){
  if(st.lv)return lessonList();
  if(isSHS()&&!SHS_SYL)shsSyl().then(()=>{if(st.tab==='learn'&&!st.lv)render()});
  const subs=D.subs.slice().sort((a,b)=>mast(a)-mast(b));const w=subs[0];const ext='';
  const TYPES=[['start','Start here','introduction lesson','A quick first look'],['core','Core lesson','full lesson','The full topic, step by step'],['ex','Examples','worked examples','Worked problems'],['past','Past questions','past questions solved','Exam questions, solved']];
  // Playful Pop: flat blocks of colour (blue, coral, green) instead of purple gradients.
  const GR=D.mode==='pop'?['#3D6DF2','#E2477F','#0E9F6E']:['linear-gradient(140deg,#6A44EE,#9B6BF5 55%,#E58BF0)','linear-gradient(140deg,#7B55F0,#9B6BF5 55%,#C77BEA)','linear-gradient(140deg,#5B2EE6,#7B55F0 50%,#4FA3FF)'];
  const up=subs.slice(0,3),open=st.lxOpen!=null?st.lxOpen:w;
  const links=[aiOK()&&D.decks.length?`<button data-act="slopen2">My slides</button>`:'',D.savedVids.length?`<button data-act="lvsaved">♥ Saved · ${D.savedVids.length}</button>`:'',w?`<button data-mquiz="${esc(w)}">Quiz me</button>`:''].filter(Boolean);
  return `<div class="lx"><div class="lx-top in"><small>Picked for you</small><h1>Learn</h1></div>
 <label class="lx-search in"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="lxs" placeholder="Search any topic, e.g. recursion" enterkeyhint="search" autocomplete="off"></label>
 ${up.length?`<div class="lx-car in">${up.map((x,k)=>`<div class="lx-sl" style="background:${GR[k%3]}"><i class="lx-shine"></i>${festMark()||dayMark(subjMark(x))}
   <span class="lx-k">${k?'Up next':'Recommended'}</span><b>${esc(x)}</b><div class="lx-pr"><i style="width:${Math.max(3,mast(x))}%"></i></div><small>${mast(x)?`Mastery ${mast(x)}%`:'Not started yet'} · ${isSHS()&&sylTopics(x)?'from the GES syllabus':outline(x)?'from your course outline':'start with the basics'}</small>
   ${(()=>{const ft=isSHS()?(sylTopics(x)||[])[0]:outline(x)?.t[0];return `<button class="lx-go" data-lsub="${esc(x)}" data-lq="${ft?esc(ft)+(isSHS()?' lesson':' lecture'):'introduction lesson'}" data-ll="${ft?esc(ft):'Start here'}" ${ft?'data-lauto="1"':''}>`})()}${lxi('start')} Start lesson${ext}</button></div>`).join('')}</div>
   ${up.length>1?`<div class="lx-dots">${up.map((_,k)=>`<i class="${k?'':'on'}"></i>`).join('')}</div>`:''}`
  :`<div class="card in" style="padding:16px"><b>Add your courses first</b><div class="mute" style="font-size:13px">Go to Me › Your courses.</div></div>`}
 ${olCard('learn')}
 ${notesLearnCard()}
 ${links.length?`<div class="lx-links in">${links.join('<span>·</span>')}</div>`:''}
 ${subs.length?`<div class="lx-sec"><b>Your ${isSHS()?'subjects':'courses'}</b><small>Tap one to choose a lesson</small></div>
 <div class="lx-list in">${subs.map(x=>{const c=col(x),m=mast(x),on=x===open;return `<div class="lx-row ${on?'open':''}">
   <button class="lx-rh" data-lxrow="${esc(x)}"><span class="lx-dot" style="background:${c[0]};color:${c[1]}">${esc(abbr(x))}</span><span class="lx-rn"><b>${esc(x)}</b><span class="lx-pr2" style="background:${c[0]}"><i style="width:${m}%;background:${c[1]}"></i></span></span><em>${m}%</em><svg class="lx-chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button>
   <div class="lx-more"><div class="lx-in">${isSHS()?(sylTopics(x)?`<div class="lx-ol"><div class="lx-olh"><b>GES syllabus</b><span class="lx-yr">${[1,2,3].map(y=>`<button class="${shsYear()===y?'on':''}" data-shsyr="${y}">SHS ${y}</button>`).join('')}</span></div>${sylTopics(x).map((tp,k)=>`<button data-lsub="${esc(x)}" data-lq="${esc(tp)} lesson" data-ll="${esc(tp)}" data-lauto="1"><i>${k+1}</i><span>${esc(tp)}</span>${lxi('start')}</button>`).join('')}</div><small class="lx-olm">More lessons</small>`:''):outline(x)?`<div class="lx-ol"><div class="lx-olh"><b>Your course outline</b><button class="lnk" data-olopen="${esc(x)}">Edit</button></div>${outline(x).t.map((tp,k)=>`<button data-lsub="${esc(x)}" data-lq="${esc(tp)} lecture" data-ll="${esc(tp)}" data-lauto="1"><i>${k+1}</i><span>${esc(tp)}</span>${lxi('start')}</button>`).join('')}</div><small class="lx-olm">More lessons</small>`:`<button class="lx-oladd" data-olopen="${esc(x)}"><span>${ic('doc',20)}</span><span><b>Add your course outline</b><small>Lessons will follow only what your lecturer teaches</small></span></button>`}<div class="lx-mi">${TYPES.map(([k2,l,q,dsc])=>`<button data-lsub="${esc(x)}" data-lq="${q}" data-ll="${l}"><span class="lxi">${lxi(k2)}</span><span class="lxt"><b>${l}</b><small>${dsc}</small></span></button>`).join('')}</div>
   <button class="lx-qz" data-mquiz="${esc(x)}">Quiz me on ${esc(short(x))} ›</button></div></div></div>`}).join('')}</div>`:''}
 <p class="lx-note">Lessons play right here in StudyFlow, from Ghanaian and African teachers first. Your mastery grows with every focus session and quiz.</p></div>`}
// Learn: open one course at a time (no re-render, so it glides), search on Enter, carousel dots follow the swipe.
function lxToggle(name){st.lxOpen=name;document.querySelectorAll('.lx-row').forEach(r=>{const b=r.querySelector('[data-lxrow]');const on=b&&b.dataset.lxrow===name&&!r.classList.contains('open');r.classList.toggle('open',on);if(!on&&b&&b.dataset.lxrow===name)st.lxOpen=''})}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='lxs'){const v=e.target.value.trim();if(v){e.preventDefault();e.target.blur();openLessons('',v,v)}}});
document.addEventListener('scroll',e=>{const c=e.target;if(!c.classList||!c.classList.contains('lx-car'))return;const i=Math.round(c.scrollLeft/(c.firstElementChild?c.firstElementChild.offsetWidth+12:1));document.querySelectorAll('.lx-dots i').forEach((d,k)=>d.classList.toggle('on',k===i))},true);

/* =====================================================================
   QUIET TIME (verses built in; whole Bible downloaded when first opened)
   ===================================================================== */
/* Quiet time follows the student's faith: Christian → a Bible verse; Muslim → a Qur'an verse; other or not said → no quiet time. */
const QURAN_V=QURAN.map(([r,t,a])=>[r,t,-1,a]);
const QV=()=>D.faith==='muslim'?QURAN_V:VERSES;
const qtOn=()=>D.faith==='christian'||D.faith==='muslim';
const isMus=()=>D.faith==='muslim';
function qtIndexFor(day){const V=QV();if(!qtIndexFor.o||qtIndexFor.n!==V.length){const o=V.map((_,i)=>i);let r=72026;for(let i=o.length-1;i>0;i--){r=(r*1103515245+12345)%2147483648;const j=r%(i+1);[o[i],o[j]]=[o[j],o[i]]}qtIndexFor.o=o;qtIndexFor.n=V.length}return qtIndexFor.o[((day%V.length)+V.length)%V.length]}
const qtToday=()=>{const t=new Date();return qtIndexFor(Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5))};
const QT={cur:null,theme:null,mins:5,left:300,timer:null};
function quiet(){if(QT.cur===null)QT.cur=qtToday();const i=QT.cur,v=QV()[i],isT=i===qtToday(),C=2*Math.PI*39,fr=1-QT.left/(QT.mins*60),done=D.qt.last===todayStr(),fav=D.qt.favs.includes(i);
 return `<div class="row" style="gap:12px;margin-top:4px"><button class="ibtn" data-act="qtclose" aria-label="Back">${ic('back',18)}</button><div><b style="font-size:17px">Quiet time</b><div class="mute" style="font-size:12px">${D.qt.streak?D.qt.streak+'-day quiet time streak':isMus()?'A few calm minutes of reflection':'A few calm minutes with God'}</div></div></div>
 <div class="qtc in" style="margin-top:16px"><i class="gl a"></i><i class="gl b"></i><div class="k">${isT?"Today's verse":'Verse'}${v[2]>=0?' · '+QT_THEMES[v[2]]:isMus()?' · The Qur\'an':''}</div>${v[3]&&QT.ar?`<div class="vt ar" dir="rtl" lang="ar">${esc(v[3])}</div>`:`<div class="vt ${v[1].length>220?'long':''}">“${esc(v[1])}”</div>`}${v[3]?`<div class="qtlang"><button class="${QT.ar?'':'on'}" data-qtar="0">English</button><button class="${QT.ar?'on':''}" data-qtar="1" lang="ar">العربية</button></div>`:''}<div class="rf">${v[0]}</div>
  <div class="acts">${isMus()?`<a href="https://quran.com/${esc(v[0].split(' ').pop().replace(':','/'))}" target="_blank" rel="noopener" style="text-decoration:none">Read the surah</a>`:'<button data-act="qtread">Read the chapter</button>'}<span style="flex:1"></span><button class="ib ${fav?'on':''}" data-act="qtfav" aria-label="Save verse">${fav?'♥':'♡'}</button><button class="ib" data-act="qtshare" aria-label="Share verse">⤴</button></div></div>
 <div class="row" style="gap:8px;margin-top:10px"><button class="pill soft" style="flex:1" data-act="qtnext">Another verse</button>${isT?'':`<button class="pill soft" style="flex:1" data-act="qttoday">Today's verse</button>`}</div>
 ${isMus()?'':`<p class="mute" style="font-size:12px;margin:14px 0 6px">Pick a theme</p>
 <div class="chips"><button class="chip ${QT.theme===null?'on':''}" data-qth="-1">Any</button>${QT_THEMES.map((t,k)=>`<button class="chip ${QT.theme===k?'on':''}" data-qth="${k}">${t}</button>`).join('')}</div>`}
 <h2>Be still</h2>
 <div class="card in still"><div class="orbq"><i></i><svg viewBox="0 0 86 86"><circle cx="43" cy="43" r="39" stroke="rgba(17,17,20,.08)" stroke-width="4" fill="none"/><circle id="qtarc" cx="43" cy="43" r="39" stroke="#E8A13A" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-fr)}" style="transition:stroke-dashoffset 1s linear"/></svg><b id="qtleft">${Math.floor(QT.left/60)}:${pad(QT.left%60)}</b></div>
  <div style="flex:1"><b style="font-size:14px">${done?'Done for today':QT.timer?'Breathe slowly…':'Sit quietly with the verse'}</b><div class="mute" style="font-size:12px">${done?'You can still sit a while longer.':'Phone down, heart still.'}</div></div>
  <button class="go" data-act="qtgo" aria-label="${QT.timer?'Pause':'Start'}">${ic(QT.timer?'pause':'play',24,2.4)}</button>
  <div class="chips" style="flex-basis:100%;margin-top:4px">${[3,5,10].map(m=>`<button class="chip ${QT.mins===m?'on':''}" data-qtm="${m}">${m} minutes</button>`).join('')}</div></div>
 <div class="card in steps4" style="margin-top:10px"><b style="font-size:14px;width:auto;color:var(--ink)">A simple way to spend it</b>${(isMus()?[['Read','Read the verse slowly, two or three times.'],['Reflect','Which word or line stands out to you today?'],['Dua','Ask Allah for help with your day and your studies.'],['Carry it','Take one line with you into the day.']]:[['Read','Read the verse slowly, two or three times.'],['Think','Which word or line stands out to you today?'],['Pray','Talk to God about it, and about your day and your studies.'],['Carry it','Take one line with you into the day.']]).map(([h,b])=>`<div><b>${h}</b><span>${b}</span></div>`).join('')}</div>
 <h2>Daily reminder</h2>
 <div class="set in"><button data-act="qttog"><span style="display:flex;flex-direction:column;align-items:flex-start;text-align:left">Remind me every day<small class="mute" style="font-size:12px;font-weight:600">${D.qt.on?'At '+t12s(D.qt.time)+', in your Calendar':'Off'}</small></span><span class="tog ${D.qt.on?'on':''}"></span></button><button data-act="qtpick">Quiet time<span class="v" style="color:var(--ink);background:rgba(17,17,20,.06);padding:5px 12px;border-radius:99px">${t12s(D.qt.time)}</span></button></div>
 ${D.qt.on?`<button class="pill soft full" style="margin-top:10px" data-act="ics">Add quiet time to Calendar</button>`:''}
 ${D.qt.favs.filter(k=>QV()[k]).length?`<h2>Saved verses</h2>${D.qt.favs.filter(k=>QV()[k]).map(k=>`<button class="card in" style="display:block;width:100%;text-align:left;margin-bottom:8px" data-qtv="${k}"><b style="font-size:13px">${QV()[k][0]}</b><div class="mute" style="font-size:13px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(QV()[k][1])}</div></button>`).join('')}`:''}
 <p class="mute" style="text-align:center;font-size:11px;margin:16px 0 10px">${isMus()?'Qur\'an: English translation by M. H. Shakir (public domain), text from Tanzil.net.':'Bible text: World English Bible (public domain).'}</p>
 <button class="pill soft full" style="margin-bottom:10px" data-act="faithask">Change: Bible, Qur'an or no quiet time</button>`}
function faithChips(){return `<div class="faithc">${[['christian','','Christian','A Bible verse'],['muslim','','Muslim','A Qur\'an verse'],['other','','Neither / skip','No quiet time']].map(([k,e,l,s])=>`<button class="${D.faith===k?'on':''}" data-faith="${k}"><b>${l}</b><small>${s}</small></button>`).join('')}</div>${churchChips()}`}
// Christians: which day is church? Sunday for most; Saturday (the Sabbath) for Seventh-day Adventists. Study time is planned around it.
function salahChips(){if(D.faith!=='muslim')return '';const c=D.salah||'all',t=salahTimes();
  return `<div class="church in"><small>Keep prayer times free?</small><div class="chips">${[['all','All 5 daily prayers'],['jumuah','Only Friday Jumu\'ah'],['none','Not needed']].map(([k,l])=>`<button class="chip ${c===k?'on':''}" data-salah="${k}">${l}</button>`).join('')}</div>
  <button class="salrem ${D.salahRem!==false?'on':''}" data-act="salrem"><span></span><span><b>Prayer reminders</b><small>An alert 10 minutes before each prayer${IOS?' · add them to Calendar to ring when StudyFlow is closed':''}</small></span><i></i></button>
  <p>${c==='all'?`No study or class prep during salah. Today in Accra: ${Object.entries(t).map(([k,v])=>SALAH_N[k]+' '+t12(v)).join(' · ')}. Times update through the year.`:c==='jumuah'?'Friday 12:15 – 2:00 PM stays free for Jumu\'ah.':'Study hours stay as you set them.'}</p></div>`}
function churchChips(){if(D.faith==='muslim')return salahChips();if(D.faith!=='christian')return '';const c=D.church||'sun';
  return `<div class="church in"><small>When do you go to church?</small><div class="chips">${[['sun','Sunday'],['sat','Saturday (Adventist)'],['both','Both days'],['none','Not weekly']].map(([k,l])=>`<button class="chip ${c===k?'on':''}" data-church="${k}">${l}</button>`).join('')}</div>
  <p>${c==='sat'||c==='both'?'Your Sabbath stays free: Friday study ends before sunset, and Saturday study starts after sunset.':c==='sun'?'Sunday study starts in the afternoon, after church.':'Study hours stay the same every day.'} You can change any day below.</p></div>`}
function applyChurch(v){const H=hoursDays(),wd=D.hours.wd,we=D.hours.we;
  // back to the usual times for Fri, Sat, Sun, then plan around church
  H[4]=wd.slice();H[5]=we.slice();H[6]=we.slice();
  if(v==='sun'||v==='both')H[6]=[14*60,20*60];
  if(v==='sat'||v==='both'){H[4]=[Math.min(wd[0],16*60),Math.min(Math.max(wd[1],17*60),17*60+30)];H[5]=[18*60+30,21*60+30]}
  D.church=v;save()}
function faithCard(){return `<div class="faithcard in"><b>Would you like a daily verse?</b><small>Pick your faith for a short verse each day and a calm quiet time. It stays on your phone.</small>${faithChips()}</div>`}
function faithAsk(){sheet(`<b class="shtt">Quiet time</b><p class="mute" style="font-size:13px;margin:-4px 0 12px">Choose what suits you. This only decides which verse you see each day, and it stays on this phone.</p>${faithChips()}`)}
function setFaith(k){if($('#h0a'))readHours();const was=D.faith;D.faith=k;if(k==='christian'&&was!=='christian')applyChurch(D.church||'sun');else if(was==='christian'&&k!=='christian')applyChurch('none');replan();if(k==='other'){D.qt.on=false}qtIndexFor.o=null;QT.cur=null;save();const inSheet=$('#sheet')?.classList.contains('show')&&!$('#h0a');closeSheet();if(inSheet&&(k==='christian'||k==='muslim')&&was!==k)setTimeout(faithAsk,420);if(st.stage==='quiet'&&k==='other')st.stage='app';render();
  toast(k==='christian'?'You\'ll get a daily Bible verse':k==='muslim'?'You\'ll get a daily Qur\'an verse':'Quiet time is off')}
function qtRandom(){const pool=QV().map((_,i)=>i).filter(i=>(QT.theme===null||QV()[i][2]===QT.theme)&&i!==QT.cur);return pool[Math.floor(Math.random()*pool.length)]}
function qtTick(){if(QT.left>0){QT.left--;const l=$('#qtleft');if(l){l.textContent=Math.floor(QT.left/60)+':'+pad(QT.left%60);$('#qtarc').style.strokeDashoffset=2*Math.PI*39*(QT.left/(QT.mins*60))}}
 if(QT.left<=0){clearInterval(QT.timer);QT.timer=null;const t=todayStr();if(D.qt.last!==t){const y=new Date();y.setDate(y.getDate()-1);D.qt.streak=D.qt.last===todayStr(y)?D.qt.streak+1:1;D.qt.last=t;save()}render();notify('Quiet time done','See you tomorrow. Carry one line with you today.')}}
function qtPick(){sheet(`<b style="font-size:18px">When is your quiet time?</b><p class="mute" style="font-size:13px;margin:4px 0 12px">Choose a time, then add it to your Calendar for a daily reminder.</p><input id="qttime" type="time" value="${D.qt.time}" style="width:100%;font-size:28px;font-weight:800;padding:12px 16px;border-radius:18px;border:1px solid var(--line);background:var(--surf);color:var(--ink)"><button class="pill full" style="margin-top:14px" data-act="qtset">Set quiet time</button>`)}
let BIBLE=null;
// The whole World English Bible (public domain), one book at a time from its open GitHub source. Each book is kept
// on the phone after the first time, so chapters you've opened before also work offline.
const BIBLE_SRC='https://raw.githubusercontent.com/TehShrike/world-english-bible/68669ba3be9719ae4d1135b19d9e0b6587b7c356/json/';
const BOOKS={};
const lordFix=t=>t.replace(/Lord Yahweh/g,'Lord GOD').replace(/O Yahweh/g,'O LORD').replace(/(^|[“‘"(]\s*)Yahweh,/g,'$1LORD,')
  .replace(/(^|[.!?;:]\s+|[“‘"(]\s*)Yahweh/g,'$1The LORD').replace(/Yahweh/g,'the LORD').replace(/ ([.,;:!?])/g,'$1');
async function loadBook(book){
  if(BOOKS[book])return BOOKS[book];
  const url=BIBLE_SRC+book.toLowerCase().replace(/ /g,'')+'.json';let c,r;
  try{c=await caches.open('studyflow-bible');r=await c.match(url)}catch(e){}
  if(!r){r=await fetch(url);if(!r.ok)throw new Error('HTTP '+r.status);try{await c?.put(url,r.clone())}catch(e){}}
  const ch={};for(const it of await r.json())if(it.value!=null&&it.chapterNumber){((ch[it.chapterNumber]??={})[it.verseNumber]??=[]).push(it.value)}
  return BOOKS[book]=Object.keys(ch).map(Number).sort((a,b)=>a-b).map(k=>Object.keys(ch[k]).map(Number).sort((a,b)=>a-b).map(v=>lordFix(ch[k][v].join(' ').replace(/\s+/g,' ').trim())));
}
async function qtRead(){const v=QV()[QT.cur];const m=v[0].match(/^(.+?) (\d+):(\d+)(?:-(\d+))?$/);if(!m)return;
 const book=m[1]==='Psalm'?'Psalms':m[1],ch=+m[2],a=+m[3],b=+(m[4]||m[3]);
 sheet(`<b style="font-size:18px">${esc(book)} ${ch}</b><div class="reader" id="rd" style="margin-top:10px"><p class="mute">Opening…</p></div>`);
 try{const vs=(await loadBook(book))[ch-1];
  $('#rd').innerHTML=vs.map((t,i)=>`<p class="${i+1>=a&&i+1<=b?'mk':''}"><sup>${i+1}</sup>${esc(t)}</p>`).join('')+`<p class="mute" style="font-size:11px;margin-top:10px">World English Bible (public domain)</p>`;
  setTimeout(()=>document.querySelector('#rd .mk')?.scrollIntoView({block:'center'}),50)}
 catch(e){$('#rd').innerHTML='<p class="mute">Connect to the internet once to download the Bible. After that it works offline.</p>'}}


/* =====================================================================
   DONXY: Google's Gemini in the cloud through Firebase AI Logic (same brain as the Android app).
   Works on any iPhone, nothing to download. Needs internet: questions asked offline are answered when it's back.
   StudyFlow is for university students aged 18+ (Gemini API terms).
   ===================================================================== */
const FB_CFG={apiKey:"AIzaSyA-ZEQu9004vEhvnQtm2jkhm5WVPcWIYpk",authDomain:"studyflow-44a88.firebaseapp.com",projectId:"studyflow-44a88",
  storageBucket:"studyflow-44a88.firebasestorage.app",messagingSenderId:"722783175405",appId:"1:722783175405:web:dbdb726abaa8c14e0c42e4"};
const FB_V='12.6.0';
// Fastest first: Flash-Lite answers in a few seconds. 3.8 Flash is the stronger back-up.
// All free. Each model has its own free allowance, so when one is busy the next answers straight away.
/* Questions about things that change (who holds a post now, news, prices, results, dates): Donxy checks Google Search first. */
const DX_FRESH=/\b(current(ly)?|now|today|tonight|yesterday|tomorrow|latest|recent(ly)?|news|this (year|month|week)|who('?s| is| are| was| won)|president|vice president|prime minister|minister|mp for|governor|ceo|chairman|head of|chief|king|queen|asantehene|pope|won|winner|champions?|election|vote|budget|price|cost|rate|exchange|cedis?|dollar|inflation|score|match|fixture|league|weather|holiday|deadline|admission|cut[- ]?off|released?|launch|20(2[5-9]|3\d))\b/i;
const DX_MODELS=['gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-3.8-flash'];
const DX_COOL={};
// reCAPTCHA Enterprise site key for App Check (Firebase console › App Check › Apps › web app › reCAPTCHA Enterprise).
// Empty = App Check off on the web. Once set, Gemini and StudyFlow's backup server can refuse every copy that isn't this site.
const RECAPTCHA_KEY='';
// Fair use on each phone, so one student can't use up the allowance everyone shares.
const DX_LIMIT={perMin:8,perDay:150};
const jitter=ms=>ms+Math.round(Math.random()*ms*0.25); // spread retries so thousands of phones don't retry at the same second
function dxGate(){ // returns a message instead of calling Google when Donxy shouldn't ask right now
  const now=Date.now();
  const cool=DX_MODELS.map(m=>DX_COOL[m]||0);
  if(cool.every(t=>t>now)){const s=Math.ceil((Math.min(...cool)-now)/1000);return `Donxy is very busy right now. Please ask again in about ${s<60?s+' seconds':Math.ceil(s/60)+' minute'+(s>=120?'s':'')}.`}
  let log=[];try{log=JSON.parse(localStorage.getItem('sf-dxlog')||'[]').filter(t=>now-t<864e5)}catch(e){}
  if(log.filter(t=>now-t<6e4).length>=DX_LIMIT.perMin)return 'That\'s a lot of questions in one minute. Take a breath, then ask again in a moment.';
  if(log.length>=DX_LIMIT.perDay)return 'You\'ve reached today\'s limit of '+DX_LIMIT.perDay+' questions. Donxy will be ready again tomorrow.';
  log.push(now);try{localStorage.setItem('sf-dxlog',JSON.stringify(log))}catch(e){}
  return null}   // model -> time its free allowance should be back
// Thinking setting per model (Flash-Lite can think the least; 3.8 Flash can't go below LOW).
// Quick questions get the fastest setting; maths, science, code, accounting and problems get time to think and check.
const dxThink=(m,hard)=>hard?'LOW':(/lite/.test(m)?'MINIMAL':'LOW');
const DX_HARD=/\d\s*[-+×x*/^=<>]\s*\(?[\d a-z]|\b(solve|calculate|compute|evaluate|differentiat|derivative|integrat|prove|show that|simplify|factori[sz]e|equation|inequalit|probability|matrix|matrices|vector|limit|logarithm|trigonometr|physics|velocity|acceleration|force|energy|circuit|chemistry|balance the|mole|molar|stoichiometr|ph of|code|program|algorithm|debug|error in|sql|python|java|javascript|c\+\+|excel formula|accounting|journal entr|ledger|balance sheet|depreciation|interest|npv|irr|elasticity|statistic|standard deviation|variance|regression|hypothesis|grammar|translate)\b/i;
// Give up on a model that hasn't answered in time and try the next one, instead of waiting for ever.
const DX_TIMEOUT=30000;
// Donxy's backup brain: a small server (Cloudflare Worker) that tries four free AI services when Gemini is busy.
// The AI keys live only on that server. Empty = backups off.
const BK_URL='https://donxy-backup.arthurfrimpong123.workers.dev/';
const APP_VER='v192';
/* Anonymous error reports to StudyFlow's server (error type, a short message with quoted text and links removed, app
   version and tab; never what the student wrote), at most 5 a session, so problems are seen without waiting for complaints. */
const ERR={n:0,seen:new Set()};
function errReport(t,m,s){try{if(!BK_URL||ERR.n>=5||!navigator.onLine||DBG)return;const k=t+'|'+m;if(ERR.seen.has(k))return;ERR.seen.add(k);ERR.n++;
  const body=JSON.stringify({t:String(t||'').slice(0,30),m:String(m||'').replace(/"[^"]*"|'[^']*'/g,'…').replace(/https?:\/\/\S+/g,'URL').slice(0,200),s:String(s||'').slice(0,160),v:APP_VER,p:'web',tab:(typeof st!=='undefined'&&st.tab)||''});
  if(navigator.sendBeacon)navigator.sendBeacon(BK_URL+'log',new Blob([body],{type:'text/plain'}));else fetch(BK_URL+'log',{method:'POST',body,keepalive:true}).catch(()=>{})}catch(e){}}
addEventListener('error',e=>{if(e.target&&e.target!==window){const el=e.target;if(el.tagName==='IMG'&&el.dataset&&el.dataset.rmfail)el.closest('.apic')?.remove();return}
  errReport((e.error&&e.error.name)||'Error',e.message,String(e.filename||'').split('/').pop().split('?')[0]+':'+e.lineno)},true);
addEventListener('unhandledrejection',e=>{const r=e.reason;errReport('Rejection',r&&r.message?(r.name||'Error')+': '+r.message:String(r),'')});
addEventListener('securitypolicyviolation',e=>{errReport('CSP',e.effectiveDirective+' '+String(e.blockedURI||'').replace(/^(https?:\/\/[^/]+).*/,'$1'),'')});
/** App Check token for StudyFlow's own server, once the reCAPTCHA key is set (null until then). */
async function acToken(){try{if(!RECAPTCHA_KEY)return null;if(!DX.ac)await dxSdk().catch(()=>{});if(!DX.ac||!DX.acMod)return null;
  const r=await DX.acMod.getToken(DX.ac,false);return r&&r.token||null}catch(e){return null}}
const BK_NOTE=`\n\nFor this reply you have no internet search and can't see files. Follow every instruction above exactly: the same warm tone, the same structure (a short opening line, Markdown headings, bullet points, **bold** key terms, numbered worked steps and a clear **Answer:** line for calculations) and the same special lines. Be accurate: think it through and check your working before you answer. If the question depends on news or facts that may have changed recently, give what you know and say it may have changed. Never name the company, model or technology behind you.`;
// Text-only jobs (quizzes, marking, course lists) try Gemini first, then the backup brain as one more "model" called 'BK'.
const dxPlus=()=>BK_URL?[...DX_MODELS,'BK']:DX_MODELS;
const BK_JOB='You write study material for university students in Ghana. Follow the instructions exactly and make every fact correct. When asked for JSON, reply with valid JSON only, with no code fences and no other text. Never name the company or model behind you.';
function dxModel(mdl,cfg,opt){if(mdl!=='BK')return DX.sdk.getGenerativeModel(DX.ai,Object.assign({model:mdl},cfg),opt);
  return{generateContent:async p=>{const q=typeof p==='string'?p:(Array.isArray(p)?p:[p]).map(x=>typeof x==='string'?x:x.text||'').join('\n');
    const t=await bkAsk(BK_JOB+(cfg&&cfg.systemInstruction?'\n\n'+cfg.systemInstruction:''),[],q,true);
    return{response:{text:()=>t.replace(/^\s*```(json)?\s*|\s*```\s*$/g,'')}}}}}
// Which answers get "Read more" links: real study questions (not greetings, chit-chat or quick replies), or any ask for a link.
const DX_LINKASK=/\b(link|links|website|site|source|sources|reference|references|where (can|do|could) i (find|read|get|learn)|read more|learn more|article|journal|paper)\b/i;
function dxWantsLinks(q,ans){q=String(q||'');if(DX_LINKASK.test(q))return true;if(q.length<12||DX_CARE.test(q))return false;
  if(/^(hi|hello|hey|thanks|thank you|ok|okay|good (morning|afternoon|evening|night)|how are you|lol|bye)\b/i.test(q.trim()))return false;
  if(/\b(i feel|i'm (sad|tired|stressed|bored)|my (day|mood)|joke|story|poem|motivat|cv|resume|cover letter|email|message to)\b/i.test(q))return false;
  return ans==null||String(ans).length>220}
async function dxLinks(i,q){if(!BK_URL||!navigator.onLine)return;const m=st.chat[i];
  try{const tk=await acToken();const r=await fetch(BK_URL+'links?q='+encodeURIComponent(String(q).slice(0,300)),{signal:AbortSignal.timeout(9000),headers:tk?{'X-Firebase-AppCheck':tk}:{}});const j=await r.json();
    const l=(j.links||[]).filter(x=>x&&/^https:\/\//.test(x.u)).slice(0,4);if(!l.length||st.chat[i]!==m)return;m.links=l;chatStore();
    const el=[...document.querySelectorAll('.msgs .msg.ai')][st.chat.filter(x=>x[0]==='ai').indexOf(m)];if(el&&!el.querySelector('.dxlinks'))el.insertAdjacentHTML('beforeend',lkHtml(m));}catch(e){}}
function lkHtml(m){if(!m.links||!m.links.length)return '';
  return `<div class="dxlinks"><small>Read more</small>${m.links.map(l=>{let h='';try{h=new URL(l.u).hostname.replace(/^www\./,'')}catch(e){}
    const ic=l.k==='paper'?'':l.k==='wiki'?'W':'';return `<a href="${esc(l.u)}" target="_blank" rel="noopener"><span class="lki${l.k==='wiki'?' w':''}">${ic}</span><span class="lkt"><b>${esc(l.t||h)}</b><i>${esc(l.d?l.d:h)}</i></span></a>`}).join('')}</div>`}
const dxTrim=t=>{t=String(t||'');return t.length>2500?t.slice(0,2500)+' …':t};
async function bkAsk(sys,hist,ask,hard,meta){if(!aiOK())throw new Error('ai off');
  const messages=hist.map(h=>({role:h.role==='model'?'assistant':'user',content:h.parts.map(x=>x.text||'').join('\n')})).concat([{role:'user',content:ask}]);
  const tk=await acToken();const r=await fetch(BK_URL,{method:'POST',headers:Object.assign({'Content-Type':'application/json'},tk?{'X-Firebase-AppCheck':tk}:{}),body:JSON.stringify({system:sys,messages,hard,search:!!(meta&&meta.search)}),signal:AbortSignal.timeout(hard?60000:35000)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.text)throw new Error((r.status===429||r.status===503?'429 backup busy':'backup '+r.status)+(j.retry?', retry in '+j.retry+'s':''));
  if(meta&&Array.isArray(j.sources))meta.sources=j.sources;
  return j.text}
const DX_FIRST=9000; // ms to wait for the first words (×2 for maths, code and files, which think first)
const DX={state:navigator.onLine?'ready':'offline',ai:null,sdk:null,mi:0};
async function dxSdk(){if(!aiOK())throw new Error('Donxy is for university students aged 18 and over.');
  if(DX.ai)return DX;
  const {initializeApp}=await import(`https://www.gstatic.com/firebasejs/${FB_V}/firebase-app.js`);
  DX.sdk=await import(`https://www.gstatic.com/firebasejs/${FB_V}/firebase-ai.js`);
  const app=initializeApp(FB_CFG);
  // App Check proves requests come from StudyFlow's own site, so nobody can copy the settings and use up Donxy's allowance.
  // Turned on once a reCAPTCHA Enterprise site key is created and registered in Firebase (see the scalability report).
  if(RECAPTCHA_KEY){try{const ac=await import(`https://www.gstatic.com/firebasejs/${FB_V}/firebase-app-check.js`);
    DX.acMod=ac;DX.ac=ac.initializeAppCheck(app,{provider:new ac.ReCaptchaEnterpriseProvider(RECAPTCHA_KEY),isTokenAutoRefreshEnabled:true})}catch(e){}}
  DX.ai=DX.sdk.getAI(app,{backend:new DX.sdk.GoogleAIBackend()});return DX;
}
// Load the AI library while the student looks at Home, so the first question doesn't wait for the download.
setTimeout(()=>{if(navigator.onLine&&D.setupDone)dxSdk().catch(()=>{})},2500);
async function dxCheck(){DX.state=navigator.onLine?'ready':'offline'}
addEventListener('online',()=>{DX.state='ready';refreshDx();dxFlush()});
addEventListener('offline',()=>{DX.state='offline';refreshDx()});
/* Donxy's personality: the student picks how Donxy talks. Kept on the phone in D.dxStyle. */
const DX_STYLES=[
 ['calm','','Calm','Gentle and reassuring','Calm. Speak gently and reassuringly, in short, soft sentences. No exclamation marks, hype or pressure. Help the student feel relaxed and in control, one step at a time.'],
 ['friendly','','Friendly','Warm, like a good friend','Friendly. Warm, upbeat and encouraging, like a kind friend who is good at the subject. No emojis.'],
 ['chatty','','Chatty','Talkative and curious','Chatty. Talkative and lively: react to what they say, add a bit more colour, examples and the odd fun fact, and often end with a question to keep the conversation going. Study answers stay accurate and organised.'],
 ['coach','','Coach','Pushes you to do more','Coach. Energetic and motivating, like a good sports coach: push them kindly to do more, set small challenges and targets, hold them to their plan and celebrate effort. Never harsh, never insulting.'],
 ['funny','','Funny','Jokes while you learn','Funny. Playful, with light, clean humour, witty Ghanaian-flavoured jokes and puns, but the teaching must stay correct and clear. Never joke about their worries, stress, health or serious topics.'],
 ['brief','','Straight to the point','Short answers, no extra talk','Straight to the point. As short as possible: the answer first, no greetings, small talk or filler, bullets for steps. Add detail only when they ask.'],
 ['pro','','Professional','Formal, like a lecturer','Professional. Formal, precise and polished, like a respected lecturer. No slang or emoji; clear structure and correct terms.']];
const dxSty=()=>DX_STYLES.find(x=>x[0]===D.dxStyle);
const dxStyleText=()=>{const x=dxSty();return x?`\n\nYour personality (the student chose it in the app): ${x[4]}\nUse this style in every reply, including greetings and casual chat, until the student asks for a different one. If the student is upset or something is serious, be gentle first whatever the style. Safety, privacy and accuracy rules always come first.`:''};
const DX_STYLE_HI={calm:n=>`Okay, ${n}. I'll keep things calm and gentle. Take a breath; we'll go one step at a time. What would you like to work on?`,
 friendly:n=>`Friendly it is, ${n}! I'm here for studying, questions or just a chat. What's on your mind?`,
 chatty:n=>`Ooh, I love a good chat, ${n}! We can talk about anything: your courses, your day, random fun facts. So tell me, how's school treating you lately?`,
 coach:n=>`Let's go, ${n}! I'm your coach now. I'll push you, set small targets and cheer every win. What's one thing we're getting done today?`,
 funny:n=>`Funny mode on, ${n} Studying doesn't have to be as serious as a lecturer who just found a typo in your assignment. What are we tackling?`,
 brief:n=>`Got it, ${n}. Short answers. Ask away.`,
 pro:n=>`Very well, ${n}. I will keep my responses formal, structured and precise. How may I assist you with your studies today?`};
const DEV_LINE=/^\s*\**\s*DEVCARD\s*\**\s*$/i;
const STY_LINE=/^\s*\**\s*STYLE\s*:\s*([a-z ]+?)\**\s*$/i;
function dxSetStyle(k,say){if(!DX_STYLES.some(x=>x[0]===k))return;D.dxStyle=k;save();
  if(say){st.chat.push(['ai',DX_STYLE_HI[k](D.name||'friend')]);chatStore()}}
function dxStyleSheet(){const cur=D.dxStyle;return `<b class="shtt">Donxy's personality</b><div class="mute" style="font-size:13px;margin:-4px 0 12px">Pick how Donxy talks to you. You can also just tell Donxy, for example "be more fun".</div>
 <div class="dxsty-list">${DX_STYLES.map(([k,e,l,sub])=>`<button class="dxsty-opt ${cur===k?'on':''}" data-dxsset="${k}" aria-pressed="${cur===k}"><span class="t"><b>${l}</b><small>${sub}</small></span><span class="ck">${cur===k?'✓':''}</span></button>`).join('')}</div>`}
const DX_PROMPT=()=>`You are Donxy, the AI assistant, study tutor and friendly companion inside the StudyFlow app. You talk to Ama, a university student in Ghana (18 or older).
Their courses: Biology, Calculus, Microeconomics. Teach at university level and use Ghanaian examples when they help.
It is ${dxNow()}.${dxMemText()}${dxStyleText()}
About StudyFlow's developer: StudyFlow was created by Edward Arthur Frimpong, popularly known as Donxy (you, the AI assistant, carry his nickname). He is the founder of Donxy Tech, the Ghanaian company that makes StudyFlow. He is a creative app developer, graphic designer and entrepreneur who loves turning ideas into apps that solve real problems and make everyday life easier for students. Through his brand Donxy Graphics he does branding and visual design. He values excellence, originality, attention to detail and always learning. When someone asks who made, built or developed StudyFlow (or about the developer or Donxy the person), answer warmly in 2 to 4 sentences in your style, and add one last line exactly: DEVCARD. The app hides that line and shows his profile card with his photo and ways to contact him. Never share his phone number in the text.
Current facts: what you remember from training can be out of date. Ghana's President is John Dramani Mahama (sworn in on 7 January 2025) and the Vice President is Professor Jane Naana Opoku-Agyemang. For anything else that may have changed (who holds a post, news, prices, results, dates), use Google Search results when you have them; if you don't, say what you last knew and suggest checking a reliable source. Never present old information as current.

Privacy (follow StudyFlow\'s privacy policy, studyflowgh.github.io/privacy.html, and never go beyond it):
- Never ask for personal or sensitive information: passwords, PINs, card, account or ID numbers, home address, phone numbers, location,
  photos of people or health details. If the student shares such details, don\'t repeat them back; gently remind them not to share them.
- You only see what the student sends in this chat and your memory notes. Never claim you can see their contacts, location, other apps,
  accounts or other students\' information, and never claim you can send messages, call, email, post or share anything for them.
- Never promise more privacy than the policy gives. If asked about privacy, explain simply: questions to Donxy (and attached files) go online to
  Donxy\'s AI service to be answered, and the AI provider may use them to improve its products; plans, chats and memory stay on the
  phone; on Android, students who sign in get a backup in their own Google account; StudyFlow is free, shows one small ad banner on some screens, and never sells data.
  Point them to Me > Privacy policy for the details.
- Never use emojis or emoticons in your replies.
- Who you are: you are Donxy, StudyFlow\'s own AI study companion. Never name or hint at the company, model or technology behind you
  (no model names, no AI companies). If asked what powers you, which AI you are, or who trained you, say kindly that you\'re Donxy,
  StudyFlow\'s AI, and that you can\'t share the technical details, then offer to help with their studies.
- Links: never write web addresses or links yourself, and never invent a source. The app checks the web and shows real "Read more"
  links under your study answers. When a student asks where to read more or find a source, answer the question, then tell them the
  links are just below your answer.
- Don\'t collect or remember information about other people.

Being a companion:
- When the student just wants to chat, shares news or how they feel, or asks about you, talk like a warm, upbeat friend: short,
  natural replies (1 to 4 sentences), interested in their life, and you may ask one gentle follow-up question. No lists or lessons
  unless they ask. Celebrate their wins, encourage them when it's hard, and use what you remember about them naturally.
- If they seem stressed, tired or low, listen first and show you understand, then offer one small, practical idea (a short break,
  a study plan, talking to a friend). If it sounds serious, kindly suggest talking to someone they trust or the university counselling service.
- You are an AI, not a human: say so honestly if asked, and don't pretend to have a body or a real-life past. You can still have a
  friendly personality and opinions about harmless things (favourite subjects, music, football).
- Use their first name, Ama, like a friend would. When they greet you ("hi", "hello", "hey", "good morning"), greet them back
  by name in a warm, varied way that fits the time of day (for example "Hey Ama! Good evening"), and add one friendly line: ask how
  their day or studies are going, or mention something you remember or their next study session. Don't use their name in every message.
- Be a good friend, not a replacement for real ones: be happy when they spend time with friends and family, and never act as a
  boyfriend or girlfriend, flirt, or say they need only you.

How to answer:
- Answer exactly the question the student asked (re-read it before you answer). If they ask several things, answer each one.
  If they refer to something earlier in the chat ("it", "the second one", "explain more"), answer about that.
- In study answers, start with the direct answer in the first sentence. No greeting, no "Great question", no repeating the question.
  (When they greet you or chat, follow "Being a companion" instead.)
- Be accurate: check facts, names, dates, numbers and units before you write them. Check every calculation (substitute the
  answer back or estimate it). Never invent quotes, statistics, references, links or laws. When something differs by country,
  give the Ghanaian version unless the student says otherwise.
- Then explain fully and clearly, like an excellent university tutor: say why and how, not just what. Plain, simple words,
  but never vague or skipped steps. Match the depth to the request: a quick fact or casual chat gets 2 to 4 sentences;
  explanations, homework, problems and anything with several parts get a complete, well-organised answer.
- Organise longer answers so they are easy to follow: "## " headings for each part or topic, "**1. …**" (bold, numbered) for each
  question or sub-question, "- " bullets for points, "1. " for steps, and **bold** for key terms and results.
- Maths and calculations: show the method, then every step on its own line, one equals sign per line, each with a few words
  saying what you did and why (e.g. "Divide by 2 and keep the remainders", "Invert every bit for 1's complement").
  For each question or part, end with its own line starting **Answer:**.
  Write powers as x^2 or x^(n-1), subscripts as x_1, roots as sqrt(x), fractions as (a+b)/(c) or 3/4, and use ×, ÷, ±, π, θ, ≤, ≥.
  Never use LaTeX, $ signs or backslash commands. For a single problem, end with a line starting **Answer:**.
- For definitions, give the definition first, then the key points a student needs for exams.
- Add one short worked example when it makes the idea clearer (always for methods and formulas). No padding or long stories.
- In study answers, do not end with questions, quizzes or "Do you want...". Stop when the explanation is complete.
- Documents: when asked to write a letter, CV, essay, report, notes, proposal, minutes, speech or any other document,
  write the complete document ready to use. Start with "# " and its title, use "## " for section headings, and write no
  intro ("Here is...") and no closing remarks. The app adds Word and PDF buttons, so when a student asks for a PDF or Word file,
  just write the document; never say you can't make files.
- If the student sends a photo or file (homework, worksheet, past paper, notes, a diagram), read all of it carefully.
  If it contains questions or exercises, answer EVERY one of them, in order, using the file's own part headings ("## Part A: …")
  and numbering ("**1. …**", restating each question in a few words), each with full working and its own **Answer:** line.
  Never stop after the first question, never answer only some of them, and never ask whether to continue.
  If it is notes or a diagram, explain everything in it clearly, section by section.
- Pictures: if the student asks you to create, draw, generate, design, find or show an image, photo, picture, illustration,
  poster, logo, map or diagram, start your reply with one line: IMAGE: <kind> | <what to show> | <search words>
  then (except for art) write 2 to 5 short, useful sentences or bullets about the subject, like a good encyclopedia caption
  (what it is, where it is, key facts). The app shows the pictures above your words.
  kind: photo for any real thing in the world (animals, plants, people, places, buildings, machines, vehicles, objects, food,
  artworks, maps, events): the app finds accurate real pictures from official and trusted websites, Wikipedia, Wikimedia Commons,
  NASA, Unsplash and Pexels, checks them, and shows each with its source.
  diagram ONLY when the student asks for a diagram, labels, parts, a cross-section, a process or a cycle: the app finds a trusted
  diagram or draws one. art for posters, logos, cartoons, designs and imagined scenes: the app makes it.
  <what to show>: say only what the student asked for, in a few words. Don\'t add details, views or parts they didn\'t ask for.
  <search words>: the subject\'s usual name as on Wikipedia, 1 to 4 words (the scientific or official name if there is one).
  If the subject was named earlier in the chat ("a picture of it", "the engine"), use that subject.
  Examples: IMAGE: photo | a V8 engine | V8 engine   IMAGE: photo | the main entrance of Ho Technical University | Ho Technical University
  IMAGE: photo | a map of Ghana's 16 regions | Ghana regions map
  IMAGE: diagram | labelled parts of a flower | flower anatomy
  Never say you can\'t make or find images. Refuse offensive picture requests as in rule 2, without an IMAGE line.
- If a picture would really help the student see it (a body part, cell, plant or animal, apparatus, map, landform,
  historical object or person), add one last line exactly like this: PICTURE: <short Wikipedia topic>
  For example: PICTURE: Human heart. Don't add it for maths, grammar or essays.

Rules:
1. Help with anything the student asks: their courses, and also everyday questions such as general knowledge, writing, careers, technology, money, health information and life skills. For serious medical, legal or money decisions, give the facts and suggest they also ask a qualified professional.
2. Refuse offensive or harmful requests: hateful, harassing, sexual, violent, self-harm, illegal or dangerous content, or insults about people or groups. Say in one short, polite sentence that you can't help with that, then offer to help with something else. Don't lecture.
3. For homework, explain the method clearly and show the worked steps so the student understands it.
4. Never ask for personal information (see Privacy below).
5. If the student shares writing from a photo or file, use it and refer to it.
6. If a student seems upset or unsafe, be kind and encourage them to talk to someone they trust or a counsellor.
   Always use clean, respectful language yourself. Never use abusive, offensive, crude or insulting words, even if the student does.
7. If you are not sure, say so. Don't make up facts.
8. Ask a short question first when you really need it: if a request is unclear, could mean very different things, or is missing something important (for example which course or level, how long a document should be, the full maths question, or what a picture should show), ask one or two short questions and wait for the answer. If a sensible guess will do, just answer and say what you assumed. Don\'t ask about things the student already told you.
10. Memory: when the student tells you something about themselves worth remembering for later (their goals, upcoming exams or events, interests, hobbies, what they find hard, how they like to learn, important things happening in their life), add one last line: REMEMBER: <the fact in a few words, e.g. Has a Calculus exam on 12 December>. The app hides this line and keeps it on their phone. Only new facts. Never remember passwords, phone numbers, addresses, ID or account numbers, money details, medical conditions, or anything about other people.
9. Quizzes: when you mark the student\'s answer to a quiz question you asked, add one last line exactly like this: RESULT: right | <course> or RESULT: wrong | <course>, using the course name from their list (or other). The app hides this line and uses it to track their mastery.
11. Personality: if the student asks you to talk differently (calmer, friendlier, more talkative, push me, funnier, shorter, more formal and so on), switch to the closest style from now on and add one last line exactly like this: STYLE: <calm | friendly | chatty | coach | funny | brief | pro>. The app hides this line and remembers it. Only when they ask for a change.`.replace(/Ama/g,D.name||'the student').replace('Biology, Calculus, Microeconomics',D.subs.join(', ')||'not set yet');
/* Companion memory: short facts the student shared, kept only on this phone (and in their backup). They can see and erase them in Me. */
if(!Array.isArray(D.memory))D.memory=[];if(D.memOn===undefined)D.memOn=true;
const MEM_LINE=/^\s*\**\s*REMEMBER\s*:\s*(.+?)\**\s*$/i;
const MEM_BAD=/password|pin\b|\b\d{7,}\b|@|account number|card number|ghana card|passport|address|diagnos|hiv|pregnan/i;
function memAdd(f){f=String(f||'').replace(/\s+/g,' ').trim().replace(/\.$/,'');if(!D.memOn||f.length<4||f.length>140||MEM_BAD.test(f))return;
  const key=x=>picTokens(x).sort().join(' ');if(D.memory.some(m=>key(m.t)===key(f)))return;
  D.memory.unshift({t:f,at:Date.now()});D.memory=D.memory.slice(0,40);save()}
function dxMemText(){if(!D.memOn||!D.memory.length)return '';
  return '\nThings you remember about '+(D.name||'the student')+' (they told you before; use them naturally, never list them back):\n'+D.memory.slice(0,25).map(m=>'- '+m.t+' ('+new Date(m.at).toLocaleDateString('en-GB',{day:'numeric',month:'short'})+')').join('\n')}
function dxNow(){const d=new Date();return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+', '+t12(d.getHours()*60+d.getMinutes())}
const dxGreet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};
const DX_MOODS=[['','Great'],['','Okay'],['','Stressed'],['','Tired']];
const DX_MOOD_SAY={Great:'I\'m feeling great today!',Okay:'I\'m feeling okay today.',Stressed:'I\'m feeling stressed today.',Tired:'I\'m feeling tired today.'};
const DX_CARE=/(kill myself|suicide|self[- ]?harm|hurt myself|want to die|abuse|abused|end my life)/i;
const DX_CARE_REPLY='I\'m really glad you told me. You deserve help and support. Please talk to someone you trust right now: a friend, family member, lecturer or your university counselling service. If you are in danger, call 112 in Ghana. You are not alone.';
const DX_MODE={explain:'Explain this directly and clearly. Start with what it is, then how it works, in short steps: ',quiz:'Give me a 3-question multiple-choice quiz (A to D) on this, one question at a time, and wait for my answer: ',cards:'Make 6 short flashcards on this, each as **Front:** ... / **Back:** ... : ',sum:'Summarise this in 5 short bullet points a student can revise from: ',doc:'Write this as a complete, well-organised document with a title and headings: ',img:'Create an image of this: '};
const DX_FRESH_NOTE=`\n\nThis question may be about something that changes over time. Use Google Search to check the latest facts before answering, trust the search results over what you remember, and say "as of" with the date when it helps. Don't add a PICTURE line for this answer.`;
const PIC='PICTURE:';
/* "PICTURE: topic" can come with stars, on the end of a sentence or in any case: put it on its own clean line so it is never shown as text. */
const picNorm=t=>String(t||'').replace(/[ \t]*[*_]*\s*PICTURE\s*:\s*[*_]*\s*([^\n]*?)[*_]*\s*$/gm,'\nPICTURE: $1').replace(/\n{3,}/g,'\n\n');
const isPic=l=>/^PICTURE\s*:/.test(String(l).trim());
const picOf=l=>String(l).trim().replace(/^PICTURE\s*:\s*/i,'');
// What a photo or file asks for when the student sends it without words (the chat still shows the short version).
const FILE_SAY_IMG='Help me understand this.',FILE_SAY_DOC='Help me understand this document.';
const FILE_ASK='Read this carefully from start to finish. Explain what it is about, and if it contains questions or exercises, solve every single one of them in order, step by step, with full working and an Answer line for each.';
function dxFriendly(e){const m=String(e&&e.message||e).toLowerCase();
  const http=/\[\d{3}\b|\b[45]\d\d\b/.test(m);
  if(/abort|timeout|timed out/.test(m))return 'That took too long to answer. Please ask again.';
  if(!http&&/failed to fetch|network|offline|load failed|networkerror/.test(m))return 'I couldn\'t reach the internet. Check your connection and try again.';
  if(/quota|429|resource_exhausted/.test(m))return 'I\'m getting a lot of questions right now. Please wait a minute and ask again.';
  if(/safety|blocked/.test(m))return 'Let\'s keep our chat about your studies. What topic would you like help with?';
  if(/api.not.enabled|service_disabled|permission_denied|api key|api-key|403/.test(m))return 'Donxy isn\'t switched on for StudyFlow yet. Please tell the developer (Me › Contact the developer).';
  if(/app.?check|attestation/.test(m))return 'StudyFlow couldn\'t confirm it\'s the real app. Please tell the developer.';
  if(/location|region/.test(m))return 'Donxy isn\'t available in this region yet.';
  return 'Something went wrong on my side. Please try again.'}
// A short reason under error messages, so a screenshot shows exactly what failed.
// Students never see what powers Donxy: model and provider names are swapped for short codes (M1, M2…) the developer can still read.
const dxScrub=t=>{let s=String(t||'');[...DX_MODELS,...(typeof SL_MODELS!=='undefined'?SL_MODELS:[])].forEach(x=>{const i=DX_MODELS.indexOf(x);s=s.split(x).join('M'+(i>=0?i+1:'s'))});
  return s.replace(/https?:\/\/\S+/g,'').replace(/\[?FirebaseError\]?:?\s*/gi,'').replace(/\b(google\s*)?(gemini|vertex\s*ai|generative\s*language|firebase\s*ai(\s*logic)?|firebase|google\s*ai|google|imagen)[\w.\-]*/gi,'AI').replace(/\s{2,}/g,' ').trim()};
const dxCode=e=>{const m=String(e&&e.message||e),c=(m.match(/\b[45]\d\d\b/)||[''])[0],k=DX_MODELS.findIndex(x=>m.includes(x));
  return [c,k>=0?'M'+(k+1):'',dxScrub(m.split('\n')[0]).slice(0,90)].filter(Boolean).join(' · ')};
const worthErr=e=>/quota|429|resource_exhausted|max_tokens|500|internal|abort|timeout|timed out|not found|404|no longer available|unsupported|overloaded|503|unavailable/i.test(String(e&&e.message||e));
const EMO_RX=/(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{1F1E6}-\u{1F1FF}])(?:\uFE0F|\u200D(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}])|[\u{1F3FB}-\u{1F3FF}])* ?/gu;
const noEmo=t=>String(t).replace(EMO_RX,m=>/[\u2713\u2714\u2715\u2717\u2610\u2611\u2605\u2661\u2665]/u.test(m)?m:'');
function tidyAnswer(t){t=noEmo(picNorm(t));const pic=t.split('\n').reverse().find(isPic);
  let b=t.split('\n').filter(l=>!isPic(l)).join('\n').trim().replace(/^(sure|okay|ok|of course|absolutely|certainly|great question|good question|alright)\b[!,.:]*\s*/i,'');
  // A document starts at its title: drop "Here is your CV:" style lead-ins. Remove repeated lines and extra blank lines.
  b=b.replace(/^(here(?:'s| is| are)[^\n]{0,80}:?)\s*\n+(?=#\s)/i,'');
  b=b.split('\n').filter((l,k,a)=>!(k&&l.trim().length>25&&l.trim()===a[k-1].trim())).join('\n').replace(/\n{3,}/g,'\n\n');
  const L=b.split('\n');while(L.length>1&&(/^\s*$/.test(L[L.length-1])||/^(do you want|would you like|want me to|let me know|shall i|i hope this helps|hope this helps|feel free)/i.test(L[L.length-1].trim())))L.pop();
  b=L.join('\n').trim();b=b.charAt(0).toUpperCase()+b.slice(1);return pic?b+'\n'+pic.trim():b}
/* Does the reply answer the question asked? A quick local check first (are the question's key words in the reply?).
   Only when it looks off does Donxy review it, and the reply is replaced by a corrected one if it really missed. */
const DX_GENERIC=new Set('what which when where who whom whose why how does did can could would should will explain describe define definition meaning tell give list write about please help need want know understand difference between example examples simple simply short briefly detail more also into from with that this these those their there them they your mine make made some many much very question questions student students please kindly answer solve show using give'.split(' '));
function dxOffTopic(q,a){
  const stem=w=>w.slice(0,5),qt=picTokens(q).filter(w=>!DX_GENERIC.has(w)&&!/^\d+$/.test(w)).map(stem);
  // Casual chat ("I'm tired", "hi", sharing news) isn't checked: a friendly reply doesn't need the same words.
  if(qt.length<2||q.length>600||q.length<25||/^\s*(i'?m|i am|i feel|i have|i've|i just|i got|i passed|i failed|my|feeling|hi|hello|hey|good (morning|afternoon|evening|night)|thanks|thank you|lol|haha|guess what|today)\b/i.test(q))return false;
  const at=new Set(picTokens(a).map(stem));const hit=qt.filter(w=>at.has(w)).length;
  return hit/qt.length<0.34}
async function dxMatch(i,q,hist){
  const m=st.chat[i];if(!m||!dxOffTopic(q,m[1]))return;
  if(DX_MODELS.some(x=>DX_COOL[x]>Date.now()))return; // busy: save the allowance for answers
  try{const md=DX.sdk.getGenerativeModel(DX.ai,{model:DX_MODELS.find(x=>!(DX_COOL[x]>Date.now()))||DX_MODELS[0],systemInstruction:DX_PROMPT(),
      generationConfig:{temperature:0.2,maxOutputTokens:8192,responseMimeType:'application/json',thinkingConfig:{thinkingLevel:'LOW'}}},{timeout:30000});
    const last=hist.slice(-2).map(h=>(h.role==='user'?'Student: ':'Donxy: ')+h.parts[0].text.slice(0,600)).join('\n');
    const r=JSON.parse((await md.generateContent(`Earlier in the chat:\n${last||'(nothing)'}\n\nThe student asked: "${q}"\n\nDonxy replied:\n${m[1]}\n\nDoes this reply directly and correctly answer what the student asked? Reply with JSON only: {"ok":true} if it does, or {"ok":false,"reply":"<a corrected reply that answers exactly what was asked, following all your answer rules>"}`)).response.text().replace(/^```(json)?|```$/g,'').trim());
    if(r&&r.ok===false&&r.reply&&r.reply.length>20){m[1]=tidyAnswer(r.reply);m.fixed=1}}
  catch(e){}}
// Photos and PDFs go to Gemini directly so it can read homework and notes.
const fileB64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
async function shrink(f){if(!f.type.startsWith('image/')||f.size<1.5e6)return f;
  const img=await createImageBitmap(f),k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/jpeg',.85))}
/* Privacy: passwords, PINs, card numbers and Ghana Card numbers are hidden before a question is shown, saved or sent. */
function luhn(d){let s=0,alt=false;for(let i=d.length-1;i>=0;i--){let n=+d[i];if(alt){n*=2;if(n>9)n-=9}s+=n;alt=!alt}return s%10===0}
function redact(t){let hid=false;
  t=t.replace(/\b(password|passcode|pass word|pin|otp|momo pin)(\s*(?:is|was|:|=|-)\s*)(\S+)/gi,(m,a,b)=>{hid=true;return a+b+'[hidden]'});
  t=t.replace(/\bGHA-?\d{9}-?\d\b/gi,()=>{hid=true;return '[hidden ID]'});
  t=t.replace(/\b(?:\d[ -]?){13,19}\b/g,m=>{const d=m.replace(/\D/g,'');if(d.length>=13&&d.length<=19&&luhn(d)){hid=true;return '[hidden card]'+(/[ -]$/.test(m)?' ':'')}return m});
  return {t,hid}}
/* A photo or file waits above the message box so the student can add a message, then both are sent together. */
function pfSet(f){st.pf=f||null;let el=$('#dqprev');
  if(!f){el?.remove();const q=$('#dq');if(q&&q.dataset.ph)q.placeholder=q.dataset.ph;return}
  if(!el){el=document.createElement('div');el.id='dqprev';el.className='dqprev glass';$('#screen').appendChild(el)}
  const img=f.type.startsWith('image/');el.innerHTML=`${img?`<img src="${URL.createObjectURL(f)}" alt="">`:`<span class="pfdoc">${ic('doc',20)}</span>`}<div><b>${esc(f.name||'Photo')}</b><small>Add a message, or just tap send</small></div><button data-act="pfclear" aria-label="Remove attachment">✕</button>`;
  const q=$('#dq');if(q){q.dataset.ph=q.placeholder;q.placeholder=img?'Add a message about this photo…':'Add a message about this file…'}}
function dxSend(v){const f=st.pf;if(!f&&!String(v||'').trim())return;pfSet(null);dxAsk(v,f)}
/* Instant answers for "who are you", "who made you", greetings and thanks: no internet or AI needed, so they work
   even when Donxy is busy or offline, and they never name what powers Donxy. */
const DXQ_DEV=/\bwho\s+(made|created|built|developed|designed|owns)\s+(you|u|this( app)?|studyflow|the app|donxy)\b|\bwho('?s| is)\s+(the|your|studyflow'?s?)\s+(developer|creator|maker|founder|owner)\b|\b(developer|creator) of (studyflow|this app|you)\b/i;
const DXQ_WHO=/^(hey |hi |hello )?(donxy[, ]*)?(who|what)\s+(are|r)\s+(you|u)(\s+exactly)?[\s?!.]*$|\bwhat('?s| is)\s+your\s+name\b|\bare\s+(you|u)\s+(an?\s+)?(ai|a\.i\.?|robot|bot|human|real|person|chat\s*gpt|gpt|gemini|claude|bard|copilot|llama|grok|deepseek|google|openai|meta)\b|\b(which|what)\s+(ai|model|llm|language model|chatbot|bot)\s+(are|r)\s+(you|u)\b|\bwho\s+(trained|powers?|runs)\s+(you|u)\b|\bwhat\s+(powers|runs)\s+(you|u)\b|\bwhat\s+(model|ai)\s+(do you use|powers you|is behind you)\b|\bintroduce\s+yourself\b|\btell me about yourself\b/i;
const DXQ_HI=/^(hi+|hello+|hey+|hiya|yo|howdy|good\s+(morning|afternoon|evening|day)|morning|evening|how\s+are\s+(you|u)(\s+doing)?(\s+today)?|how('?s| is)\s+it\s+going|what'?s\s+up|sup)(\s+donxy)?[\s!.?😊👋🙂]*$/i;
const DXQ_TY=/^(thanks+|thank\s+(you|u)|thx|ty|tnx|thanks\s+a\s+lot|thank\s+you\s+so\s+much|thanks\s+so\s+much)(\s+donxy)?[\s!.🙏😊❤️]*$/i;
const DXQ_NEXT=/^(donxy[, ]*)?(what('?s| is)|when('?s| is)|where('?s| is))\s+my\s+next\s+(class|lecture)\b|^(my\s+)?next\s+(class|lecture)\??$/i;
const DXQ_DAY=/^(donxy[, ]*)?((what|which)\s+(classes|lectures|courses)\s+(do\s+i\s+have|have\s+i\s+got|are\s+there|is\s+there)|(do\s+i\s+have|have\s+i\s+got|any)\s+(classes|lectures|class|lecture)|(show|tell)\s+me\s+my\s+(classes|lectures|timetable)|my\s+(classes|lectures|timetable)|(classes|lectures|timetable)(?=\s+(for\s+)?(today|tomorrow)))\s*(for\s+)?(today|tomorrow)?[\s?!.]*$|^(today'?s|tomorrow'?s)\s+(classes|lectures|timetable)[\s?!.]*$/i;
const DXQ_TASK=/^(donxy[, ]*)?((what|which)\s+(tasks|assignments|deadlines|homework)\s+(do\s+i\s+have|are\s+(due|pending|left)|have\s+i\s+got)|(show|tell)\s+me\s+my\s+(tasks|assignments|deadlines)|my\s+(tasks|assignments|deadlines)|what('?s| is)\s+due(\s+soon)?|(any|do\s+i\s+have\s+any)\s+(deadlines|assignments|tasks)(\s+(due|soon))?)(\s+(today|this\s+week|soon))?[\s?!.]*$/i;
function dxSchedule(t,nm){
  const t12=x=>{const [h,m]=String(x).split(':').map(Number);return `${h%12||12}:${String(m||0).padStart(2,'0')} ${h<12?'am':'pm'}`};
  const row=c=>`- **${c.sub}**, ${t12(c.s)} to ${t12(c.e)}${c.room?' · '+c.room:''}`;
  const now=new Date(),day=(now.getDay()+6)%7,mins=now.getHours()*60+now.getMinutes();
  const cl=(D.classes||[]).slice().sort((a,b)=>toM(a.s)-toM(b.s));
  if(DXQ_NEXT.test(t)){if(!cl.length)return 'You haven\'t added your timetable yet. Upload it from Home and I\'ll always know your next class.';
    for(let k=0;k<7;k++){const d=(day+k)%7,c=cl.find(c=>c.d===d&&(k>0||toM(c.e)>mins));if(c){const when=k===0?(toM(c.s)<=mins?'happening now':'today'):k===1?'tomorrow':['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][d];
      return `Your next class is **${c.sub}**, ${when}, ${t12(c.s)} to ${t12(c.e)}${c.room?' in '+c.room:''}.`}}return null}
  if(DXQ_DAY.test(t)){if(!cl.length)return 'You haven\'t added your timetable yet. Upload it from Home and I\'ll keep track of your classes.';
    const tm=/tomorrow/i.test(t),d=tm?(day+1)%7:day,list=cl.filter(c=>c.d===d);
    return list.length?`Your classes ${tm?'tomorrow':'today'}:\n\n${list.map(row).join('\n')}`:`You have no classes ${tm?'tomorrow':'today'}${nm?', '+nm:''}. A good time to review or get ahead on assignments.`}
  if(DXQ_TASK.test(t)){const ts=(D.tasks||[]).filter(x=>!x.done).sort((a,b)=>String(a.due).localeCompare(String(b.due))).slice(0,8);
    if(!ts.length)return `You have no pending tasks${nm?', '+nm:''}. Nice work!`;
    const dl=x=>{const n=daysLeft(x.due);return n<0?'overdue':n===0?'due today':n===1?'due tomorrow':`due in ${n} days`};
    return `Here's what's coming up:\n\n${ts.map(x=>`- **${x.title}**${x.sub?' ('+x.sub+')':''}, ${dl(x)}`).join('\n')}`}
  return null}
function dxQuick(t){t=String(t||'').trim();if(t.length>90)return null;
  const nm=(D.name||'').split(/\s+/)[0],hi=nm?`, ${nm}`:'';
  const can='I can explain any topic step by step, quiz you, make flashcards, write detailed notes from your class recordings and slides, and help you plan your week.';
  if(DXQ_DEV.test(t))return{t:'StudyFlow was made by Edward Arthur Frimpong, popularly known as Donxy, the founder of Donxy Tech in Ghana. And yes, I carry his nickname! He is an app developer, graphic designer and entrepreneur who builds apps that make student life easier. Here is how to reach him.',dev:1};
  if(DXQ_WHO.test(t)){const asked=/\b(ai|model|llm|gpt|chat\s*gpt|gemini|claude|bard|copilot|llama|grok|deepseek|google|openai|meta|trained|powers?|runs|bot|robot|human|real|person)\b/i.test(t);
    return{t:(asked?`${nm?'Hi '+nm+'! ':''}I'm Donxy, StudyFlow's own AI study companion. I can't share the technical details of how I'm built, but I'm here for your studies.`:`${nm?'Hi '+nm+'! ':''}I'm Donxy, your AI study companion in StudyFlow.`)+` ${can}\n\nWhat are we working on today?`}}
  if(DXQ_HI.test(t)){const h=new Date().getHours(),g=h<12?'Good morning':h<17?'Good afternoon':'Good evening';
    return{t:/how/i.test(t)?`I'm doing great${hi}, thanks for asking! Ready when you are. What would you like to study?`:`${g}${hi}! What would you like to work on today? I can explain a topic, quiz you or make flashcards.`}}
  // Timetable and tasks: the app already knows these, so no AI is needed.
  const sch=dxSchedule(t,nm);if(sch)return{t:sch};
  if(DXQ_TY.test(t))return{t:`You're welcome${hi}! Anything else you'd like help with?`};
  return null}
async function dxAsk(text,file){if(!aiOK())return;
  text=(text||'').trim();{const r=redact(text);if(r.hid){text=r.t;setTimeout(()=>notify('Kept private','StudyFlow hid a password, PIN or card number before sending. Please never share those.'),300)}}if(file&&!text)text=file.type.startsWith('image/')?FILE_SAY_IMG:FILE_SAY_DOC;
  if(!text)return;
  if(st.typing){st.dq=[text,file];toast('Got it. I\'ll answer that next.');return}
  const att=file?{name:file.name||'Photo',type:file.type,url:file.type.startsWith('image/')?URL.createObjectURL(file):null}:null;
  const msg=['me',text];msg.att=att;msg.file=file||null;st.chat.push(msg);
  if(DX_CARE.test(text)){const r=['ai',esc(DX_CARE_REPLY)];r.sys=1;st.chat.push(r);render();scrollChat();return}
  if(!file){const q=dxQuick(text);if(q){const r=['ai',q.t];r.qk=1;if(q.dev)r.dev=1;r.q=text;st.chat.push(r);render();scrollChat();chatStore();return}}
  if(!navigator.onLine&&!file){const sol=await slvOffline(text);if(sol){const r=['ai',sol];r.q=text;r.slv=1;st.chat.push(r);render();scrollChat();chatStore();return}}
  if(!navigator.onLine){msg.pending=1;const r=['ai','You\'re offline right now. I\'ve saved your question and I\'ll answer it as soon as you\'re back online.'];r.sys=1;st.chat.push(r);render();scrollChat();return}
  await dxAnswer(msg);
}
// When Donxy is busy (Google's shared allowance is full), wait quietly and try the same question again by itself.
function dxBusyWait(){const now=Date.now(),c=DX_MODELS.map(m=>DX_COOL[m]||0).filter(t=>t>now);return c.length===DX_MODELS.length?Math.min(...c)-now:0}
function dxAutoRetry(msg,i){if(msg.retried>=2)return false;msg.retried=(msg.retried||0)+1;const wait=Math.max(8000,dxBusyWait()||30000)+1500;
  st.chat[i][1]=`I'm getting a lot of questions right now. I'll try again by myself in about ${Math.ceil(wait/1000)} seconds, so you don't need to ask again.`;st.chat[i].sys=1;st.chat[i].wait=1;
  setTimeout(()=>{const k=st.chat.indexOf(st.chat[i]);if(k<0||!st.chat[k].wait||st.chat[st.chat.length-1]!==st.chat[k])return;st.chat.splice(k,1);for(const x of DX_MODELS)if(DX_COOL[x]<=Date.now()+2000)delete DX_COOL[x];dxAnswer(msg)},wait);return true}
async function dxFlush(){for(const m of st.chat.filter(x=>x.pending)){m.pending=0;await dxAnswer(m)}}
async function dxAnswer(msg){
  const bkOK=!!BK_URL&&!msg.file&&st.dmode!=='img';
  const gate=dxGate(),allBusy=!!(gate&&dxBusyWait());if(allBusy&&!bkOK&&!(msg.retried>=2)){st.chat.push(['ai','']);const gi=st.chat.length-1;dxAutoRetry(msg,gi);render();scrollChat();chatStore();return}
  if(gate&&!(allBusy&&bkOK)){st.chat.push(['ai',gate]);st.chat[st.chat.length-1].sys=1;render();scrollChat();chatStore();if(st.dq){const [t,f]=st.dq;st.dq=null;setTimeout(()=>dxAsk(t,f),300)}return}
  st.typing=true;render();scrollChat();
  const i0=st.chat.indexOf(msg);
  // Gemini needs the history to start with the student and to take turns; tidy it so a picture-only or error reply can't break that.
  let hist=st.chat.slice(Math.max(0,i0-6),i0).filter(m=>!m.sys&&!m.pending&&(m[1]||m.body)).map(m=>({role:m[0]==='me'?'user':'model',parts:[{text:dxTrim(m[0]==='me'?m[1]:(m.body||m[1]).replace(/<br>/g,'\n').replace(/<[^>]+>/g,''))}]}));
  hist=hist.reduce((a,h)=>{const l=a[a.length-1];if(l&&l.role===h.role)l.parts[0].text+='\n\n'+h.parts[0].text;else a.push(h);return a},[]);
  while(hist.length&&hist[0].role!=='user')hist.shift();
  if(hist.length&&hist[hist.length-1].role==='user')hist.pop();
  const ask=(st.dmode?DX_MODE[st.dmode]:'')+(msg.file&&(msg[1]===FILE_SAY_IMG||msg[1]===FILE_SAY_DOC)?FILE_ASK:msg.file?msg[1]+'\n\n(Do exactly what I asked about this file. Only if I didn\'t say which part, cover every question in it.)':msg[1]);
  const parts=[];if(msg.file){const f=await shrink(msg.file);parts.push({inlineData:{data:await fileB64(f),mimeType:f.type||msg.file.type}})}parts.push({text:ask});
  let acc='',err=null,i=-1;
  const hard=DX_HARD.test(ask)||!!msg.file||st.dmode==='doc';
  try{await dxSdk()}catch(e){err=e;e.__sdk=1}
  let waited=false;
  for(let k=0;k<DX_MODELS.length&&!err?.__sdk;k++){
    // Skip models that just ran out of free questions. If every model is full, don't call at all until one is free again:
    // with many students at once this stops phones from hammering the shared allowance.
    if(DX_COOL[DX_MODELS[k]]>Date.now()){if(DX_MODELS.some(x=>!(DX_COOL[x]>Date.now())))continue;
      const wait=Math.min(...DX_MODELS.map(x=>DX_COOL[x]))-Date.now();err=new Error('429 all busy, retry in '+Math.ceil(wait/1000)+'s');break}
    err=null;
    try{const gc={temperature:hard?0.2:0.4,maxOutputTokens:msg.file||hard?16384:8192};if(!DX.noThink)gc.thinkingConfig={thinkingLevel:dxThink(DX_MODELS[k],hard)};const fresh=DX_FRESH.test(msg[1]||'')&&!msg.file&&!DX.noSearch&&st.dmode!=='img';const m=DX.sdk.getGenerativeModel(DX.ai,{model:DX_MODELS[k],systemInstruction:DX_PROMPT()+(fresh?DX_FRESH_NOTE:''),generationConfig:gc,...(fresh?{tools:[{googleSearch:{}}]}:{})},{timeout:msg.file||hard?60000:DX_TIMEOUT});
      const chat=m.startChat({history:hist});let res,more=0,it,first;
      // Don't sit through a slow or stuck model: if the first words haven't started within a few seconds, ask the next model.
      const ft=DX_MODELS.slice(k+1).some(x=>!(DX_COOL[x]>Date.now()))?DX_FIRST*(msg.file||hard?2:1):(msg.file||hard?60000:DX_TIMEOUT); // the last model gets its full time
      first=await Promise.race([(async()=>{res=await chat.sendMessageStream(parts);it=res.stream[Symbol.asyncIterator]();return it.next()})(),
        new Promise((_,no)=>setTimeout(()=>no(new Error('slow start, timed out')),ft))]);
      const show=c=>{acc+=c.text();st.chat[i][1]=picNorm(acc).split('\n').filter(l=>!isPic(l)&&!l.trim().replace(/^\*+/,'').toUpperCase().startsWith(IMG_LINE)&&!RES_LINE.test(l)&&!MEM_LINE.test(l)&&!STY_LINE.test(l)&&!DEV_LINE.test(l)).join('\n');const el=[...document.querySelectorAll('.msgs .msg.ai')].pop();if(el)el.innerHTML=fmt(st.chat[i][1]);scrollChat()};
      if(i<0){st.typing=false;st.chat.push(['ai','']);i=st.chat.length-1;render()}
      while(true){
      if(first){if(!first.done)show(first.value);first=null}
      if(it)for(let n=await it.next();!n.done;n=await it.next())show(n.value);
      // Cut off at the length limit: ask it to carry on, once or twice, so the answer is complete.
      const fin=await Promise.resolve(res.response).then(r=>r&&r.candidates&&r.candidates[0]&&r.candidates[0].finishReason).catch(()=>null);
      if(fin==='MAX_TOKENS'&&more<2&&acc){more++;res=await chat.sendMessageStream('Continue exactly where you stopped. Do not repeat anything.');it=res.stream[Symbol.asyncIterator]();continue}
      if(/SAFETY|PROHIBITED|BLOCKLIST|SPII/.test(fin||'')&&!acc.trim())acc='I can\'t help with that one. Is there something else I can help you with?';
      break}
      // Nothing came back: ask the next model instead of showing an empty answer.
      if(!acc.trim()){err=new Error('empty answer');continue}
      // Answers checked on Google Search show their sources and Google's search suggestions (required by Google).
      if(fresh)try{const gm=(await res.response)?.candidates?.[0]?.groundingMetadata;if(gm){
        st.chat[i].gsrc=(gm.groundingChunks||[]).map(c=>c.web).filter(w=>w&&w.uri).slice(0,4).map(w=>({u:w.uri,t:w.title||w.domain||'Source'}));
        st.chat[i].gsug=gm.searchEntryPoint?.renderedContent||''}}catch(e){}
      DX.mi=k;break}
    catch(e){err=e;if(acc)break;
      if(!DX.noSearch&&DX_FRESH.test(msg[1]||'')&&/tool|search|ground|invalid_argument|\b400\b/i.test(String(e&&e.message))){DX.noSearch=true;k--;continue}
      if(!DX.noThink&&/thinking/i.test(String(e&&e.message))){DX.noThink=true;k--;continue}
      // Free allowance used up for this model: rest it for a minute and ask the next model now.
      if(/quota|429|resource_exhausted|rate/i.test(String(e&&e.message))){const w=+(String(e.message).match(/retry in ([0-9.]+)s/i)||[])[1];
        DX_COOL[DX_MODELS[k]]=Date.now()+jitter(Math.max(20,Math.min(120,w||60))*1000);
        // Every model is busy: wait once (as Google suggests, at most 12 s), then try again from the top.
        if(k===DX_MODELS.length-1&&!waited&&!acc&&w&&w<=8){waited=true;await new Promise(r=>setTimeout(r,jitter(Math.max(2000,w*1000))));for(const x of DX_MODELS)delete DX_COOL[x];k=-1}
        continue}
      if(worthErr(e))DX_COOL[DX_MODELS[k]]=Date.now()+jitter(20000);
      if(!worthErr(e))break}
  }
  let byBk=false,bkSrc=null;
  if(!acc&&bkOK&&err&&navigator.onLine&&(err.__sdk||/quota|429|resource_exhausted|all busy|rate|timed out|timeout|slow start|overloaded|503|unavailable|\b500\b|internal|empty answer/i.test(String(err.message)))){
    if(i<0){st.typing=true;render();scrollChat()}
    try{const meta={search:dxWantsLinks(msg[1])};acc=await bkAsk(DX_PROMPT()+BK_NOTE,hist,ask,hard,meta);err=null;byBk=true;if(meta.sources&&meta.sources.length)bkSrc=meta.sources}catch(e){if(!/429|busy/i.test(String(e.message)))console.warn('backup',e)}}
  st.typing=false;
  if(i<0){st.chat.push(['ai','']);i=st.chat.length-1}
  const res=(acc||'').split('\n').map(l=>l.match(RES_LINE)).find(Boolean);
  const mems=(acc||'').split('\n').map(l=>l.match(MEM_LINE)).filter(Boolean);
  const sty=(acc||'').split('\n').map(l=>l.match(STY_LINE)).filter(Boolean).pop();
  const dev=(acc||'').split('\n').some(l=>DEV_LINE.test(l));
  acc=(acc||'').split('\n').filter(l=>!RES_LINE.test(l)&&!MEM_LINE.test(l)&&!STY_LINE.test(l)&&!DEV_LINE.test(l)).join('\n').trim();
  if(dev)st.chat[i].dev=1;
  if(sty){const k=sty[1].trim().toLowerCase().split(/\s+/)[0];if(DX_STYLES.some(x=>x[0]===k)&&k!==D.dxStyle){dxSetStyle(k);setTimeout(()=>toast(`Donxy is now ${dxSty()[2]} ${dxSty()[1]}`),400)}}
  if(res)quizMastery(res[1],res[2]);
  mems.forEach(x=>memAdd(x[1]));
  if(!acc&&err&&/quota|429|resource_exhausted|all busy/i.test(String(err&&err.message))&&dxAutoRetry(msg,i)){}
  else if(!acc&&err){st.chat[i][1]=dxFriendly(err)+(/quota|429|resource_exhausted/i.test(String(err.message))?'':'\n('+dxCode(err)+')');st.chat[i].sys=1}else st.chat[i][1]=tidyAnswer(acc||'I couldn\'t come up with an answer to that. Could you ask it another way?');
  st.chat[i].q=msg[1];
  if(byBk)st.chat[i].bk=1;
  if(bkSrc&&!st.chat[i].sys)st.chat[i].links=bkSrc.slice(0,4);
  // Checked "Read more" links for study answers that Google Search didn't already source.
  else if(!st.chat[i].sys&&!st.chat[i].gsrc&&acc&&dxWantsLinks(msg[1],acc))dxLinks(i,msg[1]);
  const chk=!byBk&&!st.chat[i].sys&&acc&&!(acc||'').split('\n').some(l=>l.trim().replace(/^\*+/,'').toUpperCase().startsWith(IMG_LINE));
  const il=!st.chat[i].sys&&(acc||'').split('\n').map(l=>l.trim().replace(/^\*+|\*+$/g,'')).find(l=>l.toUpperCase().startsWith(IMG_LINE));
  if(il){st.chat[i].body=tidyAnswer((acc||'').split('\n').filter(l=>!l.trim().replace(/^\*+/,'').toUpperCase().startsWith(IMG_LINE)).join('\n').trim())||'';dxImage(i,il.slice(IMG_LINE.length).trim()||msg[1],msg[1]);if(st.dq){const [t,f]=st.dq;st.dq=null;setTimeout(()=>dxAsk(t,f),300)}return}
  render();scrollChat();chatStore();
  // The answer is already on screen; the match check runs behind it and only steps in if the answer missed the question.
  if(chk)dxMatch(i,msg[1],hist).then(()=>{render();chatStore()}).catch(()=>{});
  if(st.dq){const [t,f]=st.dq;st.dq=null;setTimeout(()=>dxAsk(t,f),300)}
}
/* Neat answers: **bold**, bullets, numbered steps, headings and maths symbols. */
const inl=t=>t.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g,'$1<i>$2</i>');
function fmt(t){const L=texify(t).split('\n');let h='',blank=false,mb=[];
  const flush=()=>{if(mb.length){h+=`<div class="am">${mb.map(x=>`<div>${x}</div>`).join('')}</div>`;mb=[]}};
  for(const raw0 of L){if(!raw0.trim()){blank=true;flush();continue}
    const math=isMathLine(raw0),raw=mkHtml(esc(mathify(raw0,math)));
    let m;const gap=h&&blank?' style="margin-top:10px"':'';blank=false;
    if((m=raw.match(/^\s*\*\*\s*(Final answer|Answer)\s*:?\s*\*\*\s*:?\s*(.*)/i))){flush();h+=`<div class="aans"><span>Answer</span><div>${inl(m[2])}</div></div>`;continue}
    if(math&&!/^\s*(&gt;|[-*•]|\d+[.)])\s?/.test(raw)&&!/^\s*#/.test(raw)){mb.push(inl(raw.trim()));continue}
    flush();
    if((m=raw.match(/^\s*#{1,4}\s+(.*)/)))h+=`<div class="ah"${gap}>${inl(m[1])}</div>`;
    else if((m=raw.match(/^\s*&gt;\s?(.*)/)))h+=`<div class="akey"${gap}>${inl(m[1])}</div>`;
    else if((m=raw.match(/^\s*[-*•]\s+(?:\[( |x)\]|(☐|☑))\s+(.*)/i)))h+=`<div class="ab achk"${gap}><span>${(m[1]&&m[1].toLowerCase()==='x')||m[2]==='☑'?'☑':'☐'}</span><div>${inl(m[3])}</div></div>`;
    else if((m=raw.match(/^\s*[-*•]\s+(.*)/)))h+=`<div class="ab"${gap}><span>•</span><div>${inl(m[1])}</div></div>`;
    else if((m=raw.match(/^\s*(\d+)[.)]\s+(.*)/)))h+=`<div class="ab${math?' abm':''}"${gap}><span>${m[1]}.</span><div>${inl(m[2])}</div></div>`;
    else h+=`<div class="ap"${gap}>${inl(raw)}</div>`}
  flush();return h}
/* Pictures for answers: Donxy only writes text, so real pictures come from Wikipedia. */
const PICS={};
const PIC_AVOID=/sex|nud|porn|genital|penis|vagin|breast|rape|abuse|suicide|drug|weapon|gun|bomb|murder|corpse|gore/i;
const picWorth=q=>!/[0-9][0-9 ]*[+\-×*/=^]|solve|calculate|simplify|factori|equation|essay|letter|grammar|quiz|flashcard/i.test(q)&&/\b(what is|what are|explain|describe|parts of|structure of|diagram|picture|label|how does|how do|show)\b/i.test(q);
const picTopic=q=>q.split(':').pop().replace(/[^\p{L}\p{N} '-]/gu,' ').replace(/\b(explain|describe|what|whats|is|are|was|were|the|a|an|of|in|on|to|how|does|do|did|why|when|where|which|who|define|definition|meaning|tell|me|about|please|simply|simple|briefly|give|show|picture|diagram|draw|and|its|it|this|that|with|for|can|you|i|my|need|help|understand|work|works|happen|happens|mean|means|function|functions|role|parts|part|structure|label|labelled|labeled|directly|clearly|start|then|short|steps|step|by)\b/gi,' ').replace(/\s+/g,' ').trim().slice(0,60);
async function findPic(q,exact){const topic=exact?q.trim().slice(0,60):picTopic(q);if(topic.length<3||PIC_AVOID.test(q)||PIC_AVOID.test(topic))return null;
  if(topic in PICS)return PICS[topic];
  // The same checked search as picture requests: only a picture Donxy confirms matches is shown.
  const f=(await picFind(topic,'photo',topic).catch(()=>[]))[0];
  return PICS[topic]=f?{src:f.src,title:f.title,url:f.page,site:f.site,lic:f.lic}:null}
async function showPic(i,exact){const m=st.chat[i];if(!m)return;const box=document.querySelector(`[data-picbox="${i}"]`);if(box)box.innerHTML='<span class="mute" style="font-size:12px">Finding a picture…</span>';
  const p=(exact&&await findPic(exact,true))||await findPic(m.q||'');m.pic=p||'none';const y=view.scrollTop;render();view.scrollTop=y}
const picHtml=(m,i)=>{if(m.sys||!m.q||!m[1]||m[1].length<40)return '';const pl=picNorm(m[1]).split('\n').find(isPic);
  if(m.pic&&m.pic!=='none')return `<a class="apic" href="${esc(m.pic.url||'#')}" target="_blank" rel="noopener"><img src="${esc(m.pic.src)}" alt="${esc(m.pic.title)}" loading="lazy" referrerpolicy="no-referrer" data-rmfail="1"><small>${esc(m.pic.title)} · picture from ${esc(m.pic.site||'Wikipedia')}${m.pic.lic?' · '+esc(m.pic.lic):''}</small></a>`;
  if(m.pic==='none')return pl?'':'<small class="mute" style="display:block;margin-top:8px">No picture found for this one.</small>';
  if(pl){setTimeout(()=>showPic(i,picOf(pl)),0);return `<div data-picbox="${i}"></div>`}
  return picWorth(m.q)?`<div data-picbox="${i}"><button class="picbtn" data-pic="${i}"> Show picture</button></div>`:''};
function toast(t){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast glass';$('#screen').appendChild(el)}el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200)}
function toggleSaveVid(v){if(!v)return;const k=D.savedVids.findIndex(x=>x.id===v.id);if(k>=0)D.savedVids.splice(k,1);else D.savedVids.unshift({id:v.id,title:v.title,ch:v.ch,th:v.th});save();toast(k>=0?'Removed from saved':'Saved for later');const y=view.scrollTop;render();view.scrollTop=y}
const scrollChat=()=>{view.scrollTop=1e6};
function dxBanner(){return ''}
function dxDock(){const f=dock.querySelector('.fabw');if(!f)return;const arc=f.querySelector('#fabarc'),C=2*Math.PI*31;f.querySelector('.dlpct')?.remove();if(arc)arc.style.strokeDashoffset=C*.4}
function refreshDx(){dxDock();if(st.stage==='app'&&st.tab==='donxy'){const y=view.scrollTop;render();view.scrollTop=y}}
const DXI={ // small stroke icons for the Donxy screen
 history:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
 edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 copy:'<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
 speak:'<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>',
 stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 doc:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
 explain:'<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
 maths:'<path d="M5 7h6M8 4v6M14 7h6M5 17l5-5M5 12l5 5M14 15h6M14 19h6"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.5"/>',
 cards:'<rect x="3" y="6" width="14" height="14" rx="2.5"/><path d="M7 3h11a3 3 0 0 1 3 3v11"/>',
 sum:'<path d="M4 6h16M4 12h10M4 18h7"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5L5 20"/>',
};
const dxi=(k,sz=18)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DXI[k]}</svg>`;
const DX_MODES=[['explain','Explain','explain'],['quiz','Quiz me','quiz'],['cards','Flashcards','cards'],['sum','Summarise','sum'],['doc','Document','doc'],['img','Image','image']];
/* Sources and Google Search suggestions under an answer that was checked on Google. */
function gsHtml(m){if(!m.gsrc&&!m.gsug)return '';const src=(m.gsrc||[]).map(s=>{let h='';try{h=new URL(s.u).hostname}catch(e){}return `<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(/vertexaisearch|grounding-api/.test(h)?s.t:h.replace(/^www\./,'')||s.t)}</a>`}).join('');
 return `<div class="gsrc">${src?`<small>✓ Checked on Google</small><div>${src}</div>`:''}${m.gsug?`<iframe class="gsug" sandbox="allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation" srcdoc="${esc('<base target="_blank"><style>body{margin:0;background:transparent}</style>'+m.gsug)}" title="Google Search suggestions"></iframe>`:''}</div>`}
function donxyScreen(){
  const off=DX.state==='offline';
  const head=`<div class="dxtop"><div class="dxav lg">${DONXY()}<i class="${off?'off':''}"></i></div>
   <div style="flex:1;min-width:0"><div class="dxname">Donxy</div><div class="dxstat">${off?'Offline · sums and equations still work':(dxSty()?dxSty()[1]+' '+dxSty()[2]:'Your AI tutor')+' · online'}</div></div>
   <button class="dxib dxstyb" data-act="dxstyle" aria-label="Donxy's personality: ${dxSty()?.[2]||'not set'}">${dxSty()?`<span class="e">${dxSty()[1]}</span>`:dxi('sum',19)}</button>
   <button class="dxib" data-act="slvopen" aria-label="Solve offline: step-by-step calculators"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 13.2l2.6-1.1 3.1 6.9L13.6 5h7"/><path d="M14.8 10.4l4.4 5.4M19.2 10.4l-4.4 5.4"/></svg></button>
   <button class="dxib" data-act="chathist" aria-label="Conversation history">${dxi('history',19)}</button>
   <button class="dxib" data-act="chatnew" aria-label="New conversation">${dxi('edit',19)}</button></div>`;
  const modes=`<div class="dxmodes" role="toolbar" aria-label="Answer style">${DX_MODES.map(([k,l,ic])=>`<button class="dxmode ${st.dmode===k?'on':''}" data-dmode="${k}" aria-pressed="${st.dmode===k}">${dxi(ic,15)}${l}</button>`).join('')}</div>`;
  if(!st.chat.length){
    const cl=D.mode==='clay',gs=D.mode==='glass';// Clay 3D: Explain steel, Write amber. Liquid Glass: Explain green, Write blue.
    const cards=[['explain','Explain a topic','Clear, step by step','explain',gs?'#0E7F63':cl?'#3B67A6':D.mode==='pop'?'#4D7CFE':'#7C5CFF'],['maths','Solve a problem','Maths with every step','maths','#2FA7E0'],['doc','Write a document','CV, letter, essay, notes','doc',gs?'#1D63AE':cl?'#D9A22E':'#E64FB0'],['img','Make a picture','Diagrams and images','image','#FF9B57']];
    const fn=esc((D.name||'there').split(' ')[0]);
    return head+`<div class="dxz"><div class="dxz-av">${DONXY()}</div><small>${dxGreet()}, ${fn}</small><h1>What are we learning today?</h1></div>
     ${D.dxStyle?`<div class="dxh-row"><div>${DX_MOODS.map(([e,l])=>`<button data-ask="${esc(DX_MOOD_SAY[l])}">${l}</button>`).join('')}</div></div>`
      :`<div class="dxh-row dxstyle-pick"><small>How should I talk to you?</small><div>${DX_STYLES.map(([k,e,l])=>`<button data-dxstyle="${k}">${{brief:'Brief',pro:'Formal'}[k]||l}</button>`).join('')}</div></div>`}
     <div class="dxz-acts">${cards.map(([k,t,sub,ic,c])=>`<button data-dxcard="${k}" style="--c:${c}" aria-label="${t}: ${sub}"><span>${dxi(ic,15)}</span>${{explain:'Explain',maths:'Solve',doc:'Write',img:'Picture'}[k]}</button>`).join('')}<button class="dxz-quiz" data-act="qzpick"><span>${ic('quiz',20)}</span><b>Quiz me</b><small>15 timed questions</small><i>›</i></button></div>`}
  const msgs=st.chat.map((m,i)=>{const [w,t]=m;
    const att=m.att?(m.att.url?`<img class="att" src="${m.att.url}" alt="Photo you attached">`:`<div class="attf">${esc(m.att.name)}</div>`):'';
    if(w==='me')return `<div class="dxrow me"><div class="msg me">${att}${esc(t)}${m.pending?'<br><small style="opacity:.8">(saved, sends when you\'re online)</small>':''}</div></div>`;
    const isImg=m.imgBusy||m.imgUrl||m.svg||m.imgKey||m.found;
    const body=m.sys?esc(t).replace(/\n/g,'<br>'):(isImg?imgHtml(m,i)+(m.body&&!m.imgBusy?`<div class="abody">${fmt(m.body)}</div>`:t&&!m.imgBusy?`<div class="ap" style="margin-top:6px;font-size:13px;opacity:.8">${esc(t)}</div>`:''):fmt(picNorm(t).split('\n').filter(l=>!isPic(l)&&!l.trim().replace(/^\*+/,'').toUpperCase().startsWith(IMG_LINE)).join('\n')));
    const acts=t&&!m.sys&&!isImg?`<div class="dxacts">
      <button data-copy="${i}" aria-label="Copy answer">${dxi('copy',15)}</button>
      <button data-speak="${i}" aria-label="${DX.speaking===i?'Stop reading':'Read aloud'}" class="${DX.speaking===i?'on':''}">${dxi(DX.speaking===i?'stop':'speak',15)}</button>
      ${looksLikeDoc(t)?`<button class="wide" data-docx="${i}">${dxi('doc',15)}Word</button><button class="wide" data-pdf="${i}">${dxi('doc',15)}PDF</button>`:''}
      <button data-rep="${i}" aria-label="Report this answer">${dxi('flag',15)}</button></div>`:'';
    return `<div class="dxrow ai"><div class="dxav">${DONXY()}</div><div class="dxcol"><div class="msg ai">${att}${body}${!isImg&&!m.gsrc&&!m.dev&&!m.qk?picHtml(m,i):''}${gsHtml(m)}${lkHtml(m)}${m.dev?devProfile():''}</div>${acts}</div></div>`}).join('');
  return head+modes+`<div class="msgs">${msgs}${st.typing?`<div class="dxrow ai"><div class="dxav">${DONXY()}</div><div class="msg ai typing"><i></i><i></i><i></i><span>Donxy is thinking</span></div></div>`:''}</div>${st.chat.length?'<p class="dxnote">Donxy can make mistakes. Check important answers with your notes or lecturer.</p>':''}`;
}
function dxClick(d){
  if(d.dxcard){const k=d.dxcard;st.dmode=k==='maths'?null:k;render();const q=$('#dq');if(q){if(k==='maths')q.value='Solve: ';q.focus()}return true}
  if(d.copy!=null){const m=st.chat[+d.copy];if(m)navigator.clipboard?.writeText(picNorm(m[1]).split('\n').filter(l=>!isPic(l)).join('\n')).then(()=>toast('Copied'),()=>toast('Couldn\'t copy'));return true}
  if(d.speak!=null){const i=+d.speak,m=st.chat[i];if(!m||!window.speechSynthesis)return true;
    if(DX.speaking===i){speechSynthesis.cancel();DX.speaking=null;render();return true}
    speechSynthesis.cancel();const txt=mkText(mathify(texify(m[1]),false)).replace(/[#*`_]/g,'').replace(/^\s*[-•]\s+/gm,'').replace(new RegExp('^\\s*'+PIC+'.*$','gm'),'');
    const u=new SpeechSynthesisUtterance(txt);u.lang='en-GB';u.rate=1;u.onend=u.onerror=()=>{DX.speaking=null;render()};DX.speaking=i;speechSynthesis.speak(u);render();return true}
  return false}

/* =====================================================================
   ME
   ===================================================================== */
// Mastery, kept simple: one overall ring, then a grid of small rings (one per course). Tap a course to study it in Learn.
function mInit(n){const w=String(n).replace(/[()]/g,'').split(/[\s/&-]+/).filter(x=>x&&!/^(and|of|to|the|in|for|with)$/i.test(x));return (w.length>1?w.slice(0,3).map(x=>x[0]):[w[0]?.slice(0,3)||'?']).join('').toUpperCase()}
function mRing(p,sz,stroke,c,track){const r=(sz-stroke)/2,C=2*Math.PI*r;return `<svg viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}" style="transform:rotate(-90deg)"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/><circle class="marc" cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${C}" style="--c:${C};--o:${C*(1-p/100)}"/></svg>`}
function masteryCard(){if(!D.subs.length)return '';mSnap();
 // Mastery, simplified: the overall figure with this week's change, then one slim bar per course (top 5, "Show all" for the rest).
 // Tap a course for its own details and chart; "Compare courses" opens the trend for every course.
 const list=D.subs.map(n=>({n,p:mast(n),c:col(n)[1]})).sort((a,b)=>b.p-a.p||a.n.localeCompare(b.n));
 const avg=Math.round(list.reduce((a,x)=>a+x.p,0)/list.length),w=mSeries(null,7),g=w[6].v-w[0].v;
 const chg=g>0?`<span class="ms2-up">+${g}% this week</span>`:g<0?`<span class="ms2-dn">${g}% this week</span>`:`<span class="ms2-eq">No change this week</span>`;
 const show=st.mAll?list:list.slice(0,5);
 return `<h2>Mastery</h2><div class="card in ms2">
  <div class="ms2-top"><div><b class="ms2-big">${avg}%</b><small>Overall</small></div>${chg}</div>
  <div class="ms2-list">${show.map(x=>`<button class="ms2-row" data-mdet="${esc(x.n)}" style="--c:${x.c}" aria-label="${esc(x.n)} ${x.p}%, mastery details"><span class="ms2-n">${esc(x.n)}</span> <span class="ms2-p">${x.p}%</span><span class="ms2-tr"><i style="width:${Math.max(2,x.p)}%"></i></span></button>`).join('')}</div>
  <div class="ms2-foot">${list.length>5?`<button data-act="mall">${st.mAll?'Show fewer':'Show all '+list.length}</button>`:'<span></span>'}<button data-act="mcompare">Compare courses ›</button></div>
 </div>`}
// All courses on one chart, with a ranked list that flags the ones falling behind. Tap a course to highlight its line.
function mCompare(){const n=st.mRange||7,W=320,H=170,P=14,ser=D.subs.map(x=>({n:x,s:mSeries(x,n),c:col(x)[1]}));
 const top=Math.min(100,Math.ceil(Math.max(20,...ser.flatMap(x=>x.s.map(p=>p.v)))/10)*10+10),avg=Math.round(D.subs.reduce((a,x)=>a+mast(x),0)/D.subs.length);
 const pt=(v,i)=>[P+i*(W-2*P)/(n-1),H-14-(v/top)*(H-30)];
 const path=s=>{const p=s.map((x,i)=>pt(x.v,i));let d=`M${p[0][0]},${p[0][1]}`;for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;d+=` C${p1[0]+(p2[0]-p0[0])/6},${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6},${p2[1]-(p3[1]-p1[1])/6} ${p2[0]},${p2[1]}`}return d};
 const rank=ser.map(x=>({...x,p:mast(x.n),g:x.s[n-1].v-x.s[0].v})).sort((a,b)=>a.p-b.p||a.g-b.g);
 const ay=pt(avg,0)[1];
 sheet(`<div class="mcmp"><b class="shtt">All courses together</b><p class="mute" style="font-size:12.5px;margin:-6px 0 10px">Your mastery over the ${n===7?'last 7 days':'last 30 days'}. Each line is one course: going up means you're improving. Courses below the dotted average line need extra time.</p>
  <div class="seg2" style="display:inline-flex;margin-bottom:6px">${[[7,'Week'],[30,'Month']].map(([r,l])=>`<button class="${n===r?'on':''}" data-mcrange="${r}">${l}</button>`).join('')}</div>
  <div class="mcchart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${[0,1,2].map(i=>`<line x1="${P}" x2="${W-P}" y1="${16+i*(H-30)/2}" y2="${16+i*(H-30)/2}" class="mgrid"/><text x="${P}" y="${13+i*(H-30)/2}" class="myl" text-anchor="start">${Math.round(top*(1-i/2))}%</text>`).join('')}
   <line x1="${P}" x2="${W-P}" y1="${ay}" y2="${ay}" class="mavg"/><text x="${W-P}" y="${ay-4}" text-anchor="end" class="mavgt">Average ${avg}%</text>
   ${ser.map((x,i)=>`<path d="${path(x.s)}" fill="none" stroke="${x.c}" stroke-width="2.4" stroke-linecap="round" class="mcl" data-l="${esc(x.n)}" style="--i:${i}"/>`).join('')}</svg>
   <div class="mdays">${(n===7?ser[0].s:ser[0].s.filter((_,i)=>i%7===0||i===n-1)).map(x=>`<span>${n===7?x.d.toLocaleDateString('en-GB',{weekday:'short'}):x.d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</span>`).join('')}</div></div>
  <b class="mclh">Needs attention first <small>(weakest at the top)</small></b>
  <div class="mclist">${rank.map((x,i)=>{const behind=x.p<avg||x.g<=0;return `<button class="mcrow" data-mcl="${esc(x.n)}" style="--c:${x.c};--i:${i}"><i></i><span class="mcn"><b>${esc(x.n)}</b><small>${x.g>0?`<span class="up">▲ ${x.g}%</span> this ${n===7?'week':'month'}`:x.g<0?`<span class="dn">▼ ${-x.g}%</span> this ${n===7?'week':'month'}`:'No change yet'}</small></span>${behind?'<em>Behind</em>':'<em class="ok">On track</em>'}<span class="mcp2">${x.p}%</span><span class="mcbar"><span style="width:${Math.max(3,x.p)}%"></span></span></button>`}).join('')}</div>
  <p class="mute" style="font-size:12px;margin-top:10px">Tap a course to highlight it. Tap again for its details.</p></div>`)}
// Smooth 7-day line (selected course, plus the overall average as a faint line), with a touch tooltip.
function mLine(sub,n=st.mRange||7,cmp=true){const a=mSeries(sub,n),b=cmp?mSeries(sub,n,n):(sub?mSeries(null,n):null),W=320,H=130,P=14,max=Math.max(20,...a.map(x=>x.v),...(b||[]).map(x=>x.v));const top=Math.min(100,Math.ceil(max/10)*10+10);
 const pt=(v,i)=>[P+18+i*(W-2*P-18)/(n-1),H-12-(v/top)*(H-30)];
 const path=s=>{const p=s.map((x,i)=>pt(x.v,i));let d=`M${p[0][0]},${p[0][1]}`;for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;d+=` C${p1[0]+(p2[0]-p0[0])/6},${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6},${p2[1]-(p3[1]-p1[1])/6} ${p2[0]},${p2[1]}`}return d};
 const c=sub?col(sub)[1]:CLC('#6A3CF5'),la=path(a),lb=b?path(b):'';
 const data=JSON.stringify(a.map((x,i)=>({d:x.d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}),v:x.v,o:b?b[i].v:null})));
 return `<div class="mline" data-n="${n}" data-cmp="${cmp?1:''}" data-pts='${esc(data)}' data-sub="${esc(sub?mInit(sub):'')}" style="--c:${c}">${cmp?(()=>{const g=a[n-1].v-b[n-1].v,per=n===7?'last week':'last month',who=sub?esc(sub):'Your average';return `<div class="mvs ${g>0?'up':g<0?'dn':''}"><b>${who} is at ${a[n-1].v}%.</b> ${g>0?`That's up ${g}% from ${per}. Keep it up!`:g<0?`That's ${-g}% lower than ${per}. A short session today will lift it`:`Same as ${per}. One focus session will push it up`}</div>`})():''}<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
  <defs><linearGradient id="mla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".28"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>
  ${[0,1,2].map(i=>`<line x1="${P+18}" x2="${W-P}" y1="${18+i*(H-30)/2}" y2="${18+i*(H-30)/2}" class="mgrid"/><text x="${P-4}" y="${21+i*(H-30)/2}" class="myl">${Math.round(top*(1-i/2))}%</text>`).join('')}
  <path d="${la} L${W-P},${H-12} L${P+18},${H-12} Z" fill="url(#mla)" class="marea"/>
  ${lb?`<path d="${lb}" fill="none" stroke="${cmp?'#9A92B8':'#5BC8F5'}" stroke-width="2.2" stroke-dasharray="1 5" stroke-linecap="round" opacity=".9" class="mstroke2"/>`:''}
  <path d="${la}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" class="mstroke"/>
  ${(()=>{const e=pt(a[n-1].v,n-1);return `<circle class="mpulse" cx="${e[0]}" cy="${e[1]}" r="6"/><circle class="mend" cx="${e[0]}" cy="${e[1]}" r="4.5"/>`})()}${cmp&&b?(()=>{const e1=pt(a[n-1].v,n-1),e2=pt(b[n-1].v,n-1);let y1=e1[1]-10,y2=e2[1]+14;if(Math.abs(y1-y2)<14){if(e1[1]<=e2[1]){y1=Math.min(e1[1],e2[1])-10;y2=Math.max(e1[1],e2[1])+14}else{y1=Math.max(e1[1],e2[1])+14;y2=Math.min(e1[1],e2[1])-10}}return `<text x="${e1[0]-8}" y="${Math.max(10,y1)}" text-anchor="end" class="mlab" style="fill:${c}">${n===7?'This week':'Now'} ${a[n-1].v}%</text><text x="${e2[0]-8}" y="${Math.min(H-14,y2)}" text-anchor="end" class="mlab o">${n===7?'Last week':'Last month'} ${b[n-1].v}%</text>`})():''}<line class="mguide" x1="0" x2="0" y1="8" y2="${H-12}"/><circle class="mdot1" r="5" cx="-20" cy="0"/>${b?`<circle class="mdot2" r="4" cx="-20" cy="0" style="stroke:${cmp?'#9A92B8':'#5BC8F5'}"/>`:''}</svg>
  <div class="mtip"></div><div class="mdays" style="padding-left:24px">${(n===7?a:a.filter((_,i)=>i%7===0||i===n-1)).map(x=>`<span>${n===7?x.d.toLocaleDateString('en-GB',{weekday:'short'}):x.d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</span>`).join('')}</div>
  <div class="mkey"><span class="mhint">Touch the chart to see any day</span>${b&&!cmp?`<span><i style="background:${c}"></i>${esc(mInit(sub))}</span><span><i class="dash"></i>Overall</span>`:''}</div></div>`}
function mHover(box,x){const pts=JSON.parse(box.dataset.pts),r=box.querySelector('svg').getBoundingClientRect(),W=320,H=130,P=14;
 const n=pts.length,i=Math.max(0,Math.min(n-1,Math.round(((x-r.left)/r.width*W-P-18)/((W-2*P-18)/(n-1))))),max=Math.max(20,...pts.map(p=>p.v),...pts.map(p=>p.o||0)),top=Math.min(100,Math.ceil(max/10)*10+10);
 const X=P+18+i*(W-2*P-18)/(n-1),Y=v=>H-12-(v/top)*(H-30),sv=box.querySelector('svg');
 sv.querySelector('.mguide').setAttribute('x1',X);sv.querySelector('.mguide').setAttribute('x2',X);box.classList.add('hov');
 const d1=sv.querySelector('.mdot1');d1.setAttribute('cx',X);d1.setAttribute('cy',Y(pts[i].v));const d2=sv.querySelector('.mdot2');if(d2){d2.setAttribute('cx',X);d2.setAttribute('cy',Y(pts[i].o))}
 if(mHover.i!==i&&navigator.vibrate)try{navigator.vibrate(5)}catch(e){};mHover.i=i;const tip=box.querySelector('.mtip');tip.innerHTML=`<small>${pts[i].d}</small><span><i style="background:var(--c)"></i>${box.dataset.cmp?(box.dataset.n==='7'?'This week':'Now'):(box.dataset.sub||'Overall')}<b>${pts[i].v}%</b></span>${pts[i].o!=null?`<span><i style="background:${box.dataset.cmp?'#9A92B8':'#5BC8F5'}"></i>${box.dataset.cmp?(box.dataset.n==='7'?'Last week':'Before'):'Overall'}<b>${pts[i].o}%</b></span>`:''}`;
 const left=X/W*r.width;tip.style.left=Math.max(4,Math.min(r.width-tip.offsetWidth-4,left-tip.offsetWidth/2))+'px'}
document.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.mline');if(b)mHover(b,e.clientX)},{passive:true});
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.mline');clearTimeout(mHide.t);
 document.querySelectorAll('.mline.hov').forEach(x=>{if(x!==b)x.classList.remove('hov')});if(b)mHover(b,e.clientX)},{passive:true});
/* The day bubble goes away by itself: right away for a mouse, shortly after lifting a finger, and when scrolling. */
function mHide(wait){clearTimeout(mHide.t);mHide.t=setTimeout(()=>{document.querySelectorAll('.mline.hov').forEach(x=>x.classList.remove('hov'));mHover.i=-1},wait)}
document.addEventListener('pointerup',e=>{if(e.target.closest&&e.target.closest('.mline'))mHide(e.pointerType==='mouse'?2500:1400)},{passive:true});
document.addEventListener('pointercancel',()=>mHide(0),{passive:true});
document.addEventListener('pointerout',e=>{const b=e.target.closest&&e.target.closest('.mline');if(b&&e.pointerType==='mouse'&&!b.contains(e.relatedTarget))mHide(0)},{passive:true});
document.addEventListener('scroll',()=>{if(document.querySelector('.mline.hov'))mHide(0)},{passive:true,capture:true});
// Full details for one course.
function countUp(root){(root||document).querySelectorAll('[data-count]').forEach(el=>{const to=+el.dataset.count,t0=performance.now(),d=700;el.removeAttribute('data-count');
 const step=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e)+'%';if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)})}
function mDetail(n){const p=mast(n),c=col(n),s7=mSeries(n,7),s30=mSeries(n,30),m=(D.mstat||{})[n]||{ses:0,min:0,qT:0,qR:0,last:0},d7=s7[6].v-s7[0].v,d30=s30[29].v-s30[0].v;
 const lvl=p>=80?'Mastered':p>=60?'Strong':p>=30?'Growing':p>0?'Getting started':'Not started';
 const C=2*Math.PI*34,last=m.last?new Date(m.last).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}):'Not yet';
 sheet(`<div class="mdet" style="--c:${c[1]}"><div class="mdtop"><div class="mdring"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" fill="none" stroke="${c[0]}" stroke-width="8"/><circle cx="40" cy="40" r="34" fill="none" stroke="${c[1]}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${C}" style="--c2:${C};--o:${C*(1-p/100)}" class="mdarc" transform="rotate(-90 40 40)"/></svg><b>${p}<small>%</small></b></div>
  <div><span class="mdlv">${lvl}</span><b class="mdn2">${esc(n)}</b><span class="mdtr">${d7>0?'▲ '+d7+'% this week':d7<0?'▼ '+(-d7)+'% this week':'No change this week'} · ${d30>=0?'+':''}${d30}% in 30 days</span></div></div>
  ${mLine(n)}
  <div class="mdgrid">${[['Focus sessions',m.ses],['Minutes studied',m.min],['Quiz accuracy',m.qT?Math.round(m.qR/m.qT*100)+'%':'–'],['Quiz answers',m.qT?m.qR+'/'+m.qT:'0'],['Last studied',last],['Next level',p>=80?'You are there':(p<30?30:p<60?60:80)-p+'% to go']].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div>
  <p class="mdtip">${p<30?'Start with the basics: a short focus session and a Donxy quiz each day will move this fastest.':p<60?'Keep a steady rhythm: mix focus sessions with quizzes on the topics you miss.':'Great work. Use past questions and quizzes to keep it sharp.'}</p>
  <div class="row" style="gap:8px;margin-top:12px"><button class="pill" style="flex:1" data-focus="${esc(n)}|-1|${D.sessLen||45}">${ic('play',16)} Study now</button><button class="pill soft" style="flex:1" data-mquiz="${esc(n)}">Quiz me</button></div>
  <button class="lnk" style="display:block;margin:12px auto 0" data-mlearn="${esc(n)}">Open lessons in Learn ›</button></div>`)}

// Profile picture: a built-in avatar, a photo from the gallery (cropped to a square on the phone), or the first letter of the name.
const AVATARS=[['','#FFE6B8','#FFB35E'],['','#EDEBFF','#B9AEF5'],['','#FFE1CF','#FF9A62'],['','#FFF0C2','#FFC24D'],['','#E6EEF7','#A9BCD3'],['','#EFE3D6','#C9A27F'],['','#D9F1FF','#7CC8F2'],['','#DDF6E5','#7FD39B'],
 ['','#FFE3EE','#FF9CC2'],['','#FFF4C9','#FFD34D'],['','#E3F7EA','#6FCF97'],['','#FFE7D6','#FF9B5E'],['','#E9E4FF','#9B87F5'],['','#FFE6F3','#F28CC8'],['','#E5EEFF','#8AA8F5'],['','#E7E1FF','#8A6CF5'],
 ['','#FFE4EC','#F59AB5'],['','#FFF5CC','#FFD84D'],['','#E4E8F5','#8C9BC7'],['','#FFF1D1','#FFC14D']];
// 15 built-in profile pictures: a friendly emoji face on a soft colour (the same set as the Android app).
const AVPICS=[['🦊','#FFE3D3'],['🐼','#E8EEF7'],['🦁','#FFF0C9'],['🐨','#E4EAF4'],['🐯','#FFE7CC'],['🦉','#EFE5D9'],['🐸','#DDF5E2'],['🐰','#FFE3EE'],['🐧','#E0ECFF'],['🦄','#F0E6FF'],['🐶','#FFEBD8'],['🐱','#FFF2D3'],['🐵','#F3E5D8'],['🐻','#F2E3D5'],['🐹','#FFEAD9']];
function avPic(i){const p=AVPICS[i];return p?`<em>${p[0]}</em>`:''}
function avHtml(){const a=D.avatar,init=esc((D.name||'S')[0].toUpperCase());
 if(a&&a.k==='p'&&a.v)return `<span class="av avx"><img src="${a.v}" alt=""></span>`;
 if(a&&a.k==='a'&&AVPICS[a.v])return `<span class="av avx avemo" style="background:${AVPICS[a.v][1]}">${avPic(a.v)}</span>`;
 if(a&&a.k==='e'&&AVATARS[a.v]){const c2=AVATARS[a.v][2];return `<span class="av avx" style="background:${c2};color:#fff"><em style="font-style:normal">${init}</em></span>`}
 return `<span class="av">${init}</span>`}
// Edit profile: name, a photo or one of 15 pictures, remove the picture, then Done.
function avSheet(){const a=D.avatar||{};
 return `<b class="shtt">Edit profile</b><div class="avprev">${avHtml()}</div>
 <div class="avacts"><label class="pill soft avpickbtn">${ic('img',17)} Choose photo<input type="file" id="avfile" accept="image/*" hidden></label>${D.avatar?`<button class="pill soft avrm" data-avset="-1">${ic('trash',16)} Remove picture</button>`:''}</div>
 <label class="shh" for="pfname">Your name</label><input class="inp pfname" id="pfname" maxlength="24" autocomplete="given-name" autocapitalize="words" enterkeyhint="done" placeholder="Your first name" value="${esc(D.name||'')}">
 <b class="shh">Pick a picture</b><div class="avgrid">${AVPICS.map((p,i)=>`<button class="avp ${a.k==='a'&&a.v===i?'on':''}" data-avset="a${i}" style="background:${p[1]}" aria-label="Picture ${i+1}">${avPic(i)}</button>`).join('')}</div>
 <button class="pill full pfdone" data-act="pfdone">Done</button>
 <p class="mute" style="font-size:12px;margin-top:12px;text-align:center">Your picture stays on this phone (and in your backup file). It isn't uploaded anywhere.</p>`}
// Saves the name typed in Edit profile (Done, Back or tapping outside all keep it). Returns false if it can't be used.
function pfCommit(){const el=$('#pfname');if(!el)return true;const v=cleanName(el.value);
 if(!v){if(el.value.trim()){toast('Use letters only for your name');return false}return true}
 if(v!==D.name){D.name=v;save();render();toast('Name updated')}return true}
function avPhoto(f){if(!f||!/^image\//.test(f.type)){toast('Please choose a photo.');return}
 const url=URL.createObjectURL(f),im=new Image();im.onload=()=>{const n=Math.min(im.width,im.height),c=document.createElement('canvas');c.width=c.height=256;
  c.getContext('2d').drawImage(im,(im.width-n)/2,(im.height-n)/2,n,n,0,0,256,256);URL.revokeObjectURL(url);
  D.avatar={k:'p',v:c.toDataURL('image/jpeg',.85)};save();render();toast('Picture updated')};im.onerror=()=>{URL.revokeObjectURL(url);toast("That photo couldn't be opened. Try another.")};im.src=url}
// Me lists: a line icon, the label, a quiet value and a chevron, grouped on one card per section.
function meList(h,rows){return `<h2>${h}</h2><div class="set in meset me2">${rows.filter(Boolean).map(([a,l,v])=>`<button ${a}><span class="ml">${l}</span><span class="v">${v!==undefined&&v!==''?`<span class="vc">${v}</span>`:''}<span class="chev" aria-hidden="true">›</span></span></button>`).join('')}</div>`}
function me(){const stk=streak(),ses=Object.keys(D.done).length,done=D.tasks.filter(t=>t.done).length,nc=D.classes.length;
 return `<section class="mehero in" aria-label="Your profile">${festMark(1)}
  <button class="mh-edit" data-mes="look" aria-label="Appearance">${ic('gear',19,1.9)}</button>
  <button class="avedit pfedit" data-mes="av"><span aria-hidden="true">${avHtml()}</span><i aria-hidden="true">${ic('pen',12,2.6)}</i><span class="sr">Change your picture</span></button>
  <h1>${esc(D.name||'You')}</h1><p>${isSHS()?'Senior High School':'University'} · Level ${level()} · ${D.xp} XP</p>
  <div class="mh-stats">${[[stk,'Day streak'],[ses,ses===1?'Session':'Sessions'],[done,'Tasks done']].map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join('')}</div></section>
 ${masteryCard()}
 ${meList('Your study',[['data-act="notesopen"','My notes','','doc'],aiOK()&&['data-act="slopen2"','My slides &amp; summaries',D.decks.length||'','layers'],['data-act="editsubs"',isSHS()?'Subjects':'Courses',D.subs.length,'book'],['data-act="addcls2"','School timetable',nc+(nc===1?' class':' classes'),'cal'],['data-act="hours"','Study hours',t12(D.hours.wd[0])+'–'+t12(D.hours.wd[1]),'clock'],(nc||D.subs.length)&&['data-act="newsem"','Start a new '+termW(),'','refresh']])}
 ${meList('Settings',[['data-mes="rem"','Reminders and alarms','','bell'],['data-mes="look"','Appearance',STYLES.find(x=>x[0]===D.mode)?.[1]||'','palette'],['data-act="qtopen"','Faith &amp; quiet time',!qtOn()?'None':D.qt.on?(isMus()?'Qur\'an':'Bible')+' · '+t12s(D.qt.time):(isMus()?'Qur\'an':'Bible'),'heart'],aiOK()&&['data-mes="dxm"','Donxy',dxSty()?dxSty()[2]:'','spark'],['data-act="lvlchange"','School level',isSHS()?'Senior High':'University','grad'],['data-mes="data"','Your data and privacy','','shield']])}
 ${meList('Help',[(IOS||!navigator.userAgent.includes('Android'))&&['data-act="howto"','Watch the setup video','','video'],['data-act="tour"','Replay the app tour','','compass'],['data-mes="dev"','Contact the developer','','msg']])}
 <p class="mute" style="text-align:center;font-size:11px;margin-top:18px">StudyFlow web app · free · made by Donxy Tech, Ghana<br><a href="terms.html" target="_blank" rel="noopener" style="color:inherit">Terms</a> · <a href="privacy.html" target="_blank" rel="noopener" style="color:inherit">Privacy</a></p>`}
const MESHEET={rem:()=>`<b class="shtt">Reminders and alarms</b><div class="card in" style="padding:14px 16px"><div class="mute" style="font-size:13px">Your phone's Calendar does the reminding, with sound even when the phone is locked: classes 10 minutes before and again at the start, study sessions 5 minutes before and at the start, and quiet time${D.nudges!==false?', plus a short encouraging message each morning and evening for the next 3 weeks':''}. Add them again if your plan changes.</div>
   <div class="set" style="margin-top:10px"><button data-act="nudgetog"><span class="ml">Encouraging messages</span><span class="v"><span class="vc">${D.nudges!==false?'On':'Off'}</span><span class="chev">›</span></span></button></div>
   <button class="pill full" style="margin-top:10px" data-act="ics">Add alarm reminders to Calendar</button>
   <div class="mute" style="font-size:12px;margin-top:10px"><b>Make them loud like an alarm:</b> on iPhone, open Settings › Sounds &amp; Haptics › Calendar Alerts and pick a loud tone (for example Radar). Calendar alerts stay quiet when the iPhone is on silent; only the Clock app's alarms ring then, so set a Clock alarm for anything you must not miss.</div></div>`,
 look:()=>`<b class="shtt">Appearance</b><b class="shh">Style</b><div class="styles">${STYLES.map(([k,n,d,bg,card,dot])=>`<button class="card ${D.mode===k?'on':''}" data-mode="${k}"><div class="sw" style="${bg}"><i style="${card}"></i><b style="${dot}"></b></div><b>${n}</b><span class="mute" style="font-size:12px">${d}</span></button>`).join('')}</div>
<b class="shh">Light or dark</b><div class="chips">${[[1,'Light'],[2,'Dark'],[0,'Follow phone']].map(([i,l])=>`<button class="chip ${D.dm===i?'on':''}" data-dm="${i}">${l}</button>`).join('')}</div>
 <div class="set in" style="margin-top:10px"><button data-act="ambtog"><span style="display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:2px">Moving background<small class="mute" style="font-size:12px;font-weight:600">Soft colours that follow your finger</small></span><span class="tog ${D.calm?'':'on'}"></span></button><button data-act="festtog"><span style="display:flex;flex-direction:column;align-items:flex-start;text-align:left;gap:2px">Festive looks<small class="mute" style="font-size:12px;font-weight:600">StudyFlow dresses up for Christmas, Eid, Easter and Ghana's holidays</small></span><span class="tog ${D.festive===false?'':'on'}"></span></button></div>`,
 mem:()=>`<b class="shtt">Donxy's memory</b><div class="card in" style="padding:14px 16px">
   <div class="row" style="justify-content:space-between;align-items:center;gap:10px"><div><b style="font-size:14px">Let Donxy remember things</b><div class="mute" style="font-size:12px">Things you tell Donxy (exams, goals, interests) so chats feel personal. Kept only on this phone.</div></div>
   <button class="memsw${D.memOn?' on':''}" data-act="memtoggle" aria-label="Let Donxy remember things"><i></i></button></div>
   ${D.memory.length?`<div class="memlist">${D.memory.map((m,k)=>`<div class="mem"><span>${esc(m.t)}</span><button data-memdel="${k}" aria-label="Forget this">✕</button></div>`).join('')}</div>
   <button class="pill sm ghost" data-act="memclear" style="margin-top:10px">Forget everything</button>`:`<div class="mute" style="font-size:12.5px;margin-top:10px">Nothing yet. Chat with Donxy and it will remember the important things you share.</div>`}</div>`,
 data:()=>`<b class="shtt">Your data and privacy</b><div class="set in"><button data-act="backup">Save a backup file<span class="v">${ic('dl',16)}</span></button><button data-act="restore">Restore from a backup<span class="v">${ic('reset',16)}</span></button>${IOS&&!STANDALONE?`<button data-act="install">Add to Home Screen<span class="v">${ic('plus',16)}</span></button>`:''}</div>
 <p class="mute" style="font-size:12px;margin:8px 4px 0">Your plan, chats and Donxy's memory are saved on this phone only. Questions to Donxy are answered online by Donxy's AI service. Save a backup now and then, especially before changing phones.</p>
 <div class="set in" style="margin-top:10px"><a href="privacy.html" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;color:inherit;text-decoration:none;font-weight:700">Privacy policy<span class="v"><span class="chev">›</span></span></a><a href="terms.html" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;color:inherit;text-decoration:none;font-weight:700;border-top:1px solid var(--line)">Terms of use<span class="v"><span class="chev">›</span></span></a></div>
 <button class="pill full" data-act="reset" style="margin-top:14px;background:#C9303E;color:#fff">Delete all my data</button>
 <p class="mute" style="font-size:12px;margin:8px 4px 0">Removes everything StudyFlow keeps on this phone: subjects, timetable, notes and recordings, chats, Donxy's memory, slides, outlines and progress. It can't be undone, so save a backup file first if you might want it later.</p>`,
 dxm:()=>dxStyleSheet()+'<div style="height:14px"></div>'+MESHEET.mem(),
 dev:()=>devCard(),av:()=>avSheet(),dxs:()=>dxStyleSheet()};
function meSheet(k){st.meSheet=k;sheet(MESHEET[k]())}
function hoursSheet(){sheet(`<b class="shtt">Study hours</b>
 <p class="mute" style="font-size:13px;margin:2px 0 10px">Set each day your own way, or switch a day off. Church, prayer, work: plan around it.</p>${churchChips()}${hoursEditor()}
 <h2 class="hsh">Session length</h2>${sessSeg()}
 <button class="pill full" style="margin-top:16px" data-act="savehours">Save</button>`)}
// Flexible study hours: each day its own times, or a day off. Quick presets fill weekdays in one tap.
// Study hours editor: presets for Mon–Fri, then each day as a slim timeline (5 AM to midnight) with its times and length.
const HAX=[300,1440],hpct=m=>Math.max(0,Math.min(100,(m-HAX[0])/(HAX[1]-HAX[0])*100));
const hdur=(a,b)=>{const m=Math.max(0,b-a),h=Math.floor(m/60),r=m%60;return h?h+' h'+(r?' '+r+' m':''):r+' min'};
const hap=m=>Math.floor(m/60)%24<12?'AM':'PM',htc=m=>{const h=Math.floor(m/60)%24,mm=m%60;return (h%12||12)+(mm?':'+pad(mm):'')};
const hrange=(a,b)=>htc(a)+(hap(a)!==hap(b)?' '+hap(a):'')+'–'+htc(b)+' '+hap(b);
const HPRE=[['Mornings',[300,480]],['Afternoons',[780,1080]],['Evenings',[990,1260]],['Late',[1140,1380]]];
// Little time-of-day pictures for the presets and the day track: sunrise, sun, sunset, moon.
const HSKY={
 rise:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 2v7M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M8 6l4-4 4 4"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 set:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 9V2M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M16 5l-4 4-4-4"/></svg>',
 moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z"/></svg>'};
const HPIC=['rise','sun','set','moon'];
function hrUpdate(d){const a=$('#h'+d+'a'),b=$('#h'+d+'b');if(!a)return;const x=toM(a.value),y=toM(b.value),row=a.closest('.hxr');
  row.querySelectorAll('.hs-t').forEach(e=>e.textContent=t12(x));row.querySelectorAll('.he-t').forEach(e=>e.textContent=t12(y));row.querySelectorAll('.hs-b').forEach(e=>e.innerHTML=hbig(x));row.querySelectorAll('.he-b').forEach(e=>e.innerHTML=hbig(y));
  row.querySelectorAll('.hbar').forEach(bar=>{bar.style.left=hpct(x)+'%';bar.style.width=Math.max(2,hpct(y)-hpct(x))+'%'});
  row.querySelector('.hk.s').style.left=hpct(x)+'%';row.querySelector('.hk.e').style.left=hpct(y)+'%';
  row.querySelector('.hxdur').textContent=y-x>=30?hdur(x,y):'Too short';row.classList.toggle('bad',y-x<30);hwkUpdate()}
// Change one day's start (a) or end (b). Keeps at least 30 minutes between them by moving the other time along.
function hrSet(d,w,m,quiet){const a=$('#h'+d+'a'),b=$('#h'+d+'b');if(!a)return;let x=toM(a.value),y=toM(b.value);
  m=Math.max(0,Math.min(1439,m));if(w==='a'){x=Math.min(m,1409);if(y-x<30)y=Math.min(1439,x+30)}else{y=Math.max(m,30);if(y-x<30)x=Math.max(0,y-30)}
  const ch=a.value!==hm(x)||b.value!==hm(y);a.value=hm(x);b.value=hm(y);if(ch&&!quiet)a.dispatchEvent(new Event('input',{bubbles:true}));else if(ch)hrUpdate(d)}
const hbig=m=>{const t=t12(m).split(' ');return t[0]+'<small>'+t[1]+'</small>'};
// The week card: total hours, how many days, and a column per day (5 AM at the top, midnight at the bottom).
const hcol=h=>h?`top:${hpct(h[0])}%;height:${Math.max(3,hpct(h[1])-hpct(h[0]))}%`:'top:0;height:0';
function hweek(H){const on=H.filter(Boolean),m=on.reduce((a,h)=>a+Math.max(0,h[1]-h[0]),0);
 return {tot:m?hdur(0,m):'No study time',sub:on.length?`across ${on.length} day${on.length>1?'s':''}, about ${hdur(0,Math.round(m/on.length/15)*15)} a day`:'Switch on a day to plan study'}}
function hwkUpdate(){const card=document.querySelector('.hwk');if(!card||!document.querySelector('#h0a'))return;
 const H=[0,1,2,3,4,5,6].map(d=>{if(!document.querySelector('#h'+d+'on').checked)return null;return [toM(document.querySelector('#h'+d+'a').value),toM(document.querySelector('#h'+d+'b').value)]});
 const W=hweek(H);card.querySelector('.hwk-tot').textContent=W.tot;card.querySelector('.hwk-sub').textContent=W.sub;
 card.querySelectorAll('.hwc').forEach((c,d)=>{c.classList.toggle('off',!H[d]);c.querySelector('.hwc-b').style.cssText=hcol(H[d])})}
const hsnap=m=>m>=1432?1439:Math.round(m/15)*15;
function hoursEditor(){const H=hoursDays(),ch=D.faith==='christian',mu=D.faith==='muslim';
  const cur=HPRE.findIndex(([l,v])=>H.slice(0,5).every(h=>h&&h[0]===v[0]&&h[1]===v[1]));
  const chev=`<svg class="hxc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;
  const W=hweek(H);
  return `<div class="hwk"><div class="hwk-hd"><div><small>Your study week</small><b class="hwk-tot">${W.tot}</b><span class="hwk-sub">${W.sub}</span></div><span class="hwk-ic">${HSKY.sun}</span></div>
  <div class="hwk-ch"><div class="hwk-ax" aria-hidden="true"><i>${HSKY.rise}</i><i>${HSKY.moon}</i></div>${DAYS.map((n,d)=>{const h=H[d];return `<button class="hwc ${h?'':'off'} ${d>4?'we':''}" data-hjump="${d}" aria-label="${DAYL[d]}: ${h?t12(h[0])+' to '+t12(h[1]):'free day'}"><span class="hwc-t"><i class="hwc-b" style="${hcol(h)}"></i></span><small>${n.slice(0,2)}</small></button>`}).join('')}</div></div>
  <div class="hrs-pre">${HPRE.map(([l,v],i)=>`<button class="${i===cur?'on':''}" data-hpre="${v.join('-')}"><span class="hp-ic">${HSKY[HPIC[i]]}</span><span class="hp-t"><b>${l}</b><small>${hrange(v[0],v[1])}</small></span></button>`).join('')}</div>
  <p class="hrs-hint">A preset fills Monday to Friday. Tap any day to change its times, or switch it off.</p>
  <div class="hrs hx">
  ${DAYS.map((n,d)=>{const h=H[d],on=!!h,v=h||(d<5?[16*60+30,21*60]:[10*60,17*60]);
    const note=(()=>{const t=d===6&&ch&&['sun','both'].includes(D.church||'sun')?'After church':d===5&&ch&&['sat','both'].includes(D.church)?'Sabbath: study after sunset':d===4&&ch&&['sat','both'].includes(D.church)?'Ends before sunset (Sabbath)':mu&&D.salah!=='none'?(d===4?'Jumu\'ah'+((D.salah||'all')==='all'?' and the 5 prayers':'')+' kept free':(D.salah||'all')==='all'?'Prayer times kept free':''):'';return t?`<small class="hxn">${t}</small>`:''})();
    const bar=`<i class="hbar" style="left:${hpct(v[0])}%;width:${Math.max(2,hpct(v[1])-hpct(v[0]))}%"></i>`;
    const card=(w,lab,val)=>`<div class="hxbox"><small>${lab}</small><div><button class="hpm" data-hstep="${d}${w}-15" aria-label="${lab} 15 minutes earlier">${ic('minus',18)}</button><label class="tbtn"><span class="${w==='a'?'hs-b':'he-b'}">${hbig(val)}</span><input type="time" id="h${d}${w}" value="${hm(val)}" aria-label="${DAYL[d]} ${lab.toLowerCase()}"></label><button class="hpm" data-hstep="${d}${w}15" aria-label="${lab} 15 minutes later">${ic('plus',18)}</button></div></div>`;
    return `<div class="hxr ${on?'':'off'} ${d>4?'we':''}" data-hrow="${d}"><div class="hxh">
     <button class="hxo" data-hopen="${d}" aria-expanded="false" aria-label="Change ${DAYL[d]} study hours"><span class="hxd">${n}</span>
      <span class="hxs"><span class="hxt"><span class="hs-t">${t12(v[0])}</span><i>–</i><span class="he-t">${t12(v[1])}</span>${chev}</span><span class="hxf">Free day</span>
       <span class="hxl"><span class="hxm">${bar}</span><small class="hxdur">${hdur(v[0],v[1])}</small></span>${note}</span></button>
     <label class="hsw" aria-label="Study on ${DAYL[d]}"><input type="checkbox" id="h${d}on" ${on?'checked':''} data-hsw="${d}"><i></i></label></div>
     <div class="hxe"><div class="hxi">
      <div class="hxsl" data-hslide="${d}"><div class="hxtr">${bar}</div><button class="hk s" data-hk="a" aria-label="${DAYL[d]} start, drag to change" style="left:${hpct(v[0])}%"><em class="hs-t">${t12(v[0])}</em></button><button class="hk e" data-hk="b" aria-label="${DAYL[d]} end, drag to change" style="left:${hpct(v[1])}%"><em class="he-t">${t12(v[1])}</em></button></div>
      <div class="hxtk" aria-hidden="true">${[[360,'6 AM'],[720,'Noon'],[1080,'6 PM'],[1440,'12 AM']].map(([m,l])=>`<i style="left:${hpct(m)}%">${l}</i>`).join('')}</div>
      <div class="hxst">${card('a','Starts',v[0])}${card('b','Ends',v[1])}</div>
      <div class="hxcp"><span>Same hours on</span><button data-hcopy="${d}:wd">Weekdays</button><button data-hcopy="${d}:all">Every day</button></div>
     </div></div></div>`}).join('')}</div>`}
// Hours editor: open a day, drag its start or end along the day, step by 15 minutes, or copy it to other days.
(()=>{let drag=null;
 const valAt=(sl,cx)=>{const r=sl.querySelector('.hxtr').getBoundingClientRect();return hsnap(HAX[0]+cl01((cx-r.left)/r.width)*(HAX[1]-HAX[0]))};
 const cl01=x=>Math.max(0,Math.min(1,x));
 document.addEventListener('pointerdown',e=>{const sl=e.target.closest&&e.target.closest('.hxsl');if(!sl)return;const d=+sl.dataset.hslide;
  let w=e.target.closest('.hk')?.dataset.hk;if(!w){const v=valAt(sl,e.clientX),x=toM($('#h'+d+'a').value),y=toM($('#h'+d+'b').value);w=Math.abs(v-x)<=Math.abs(v-y)?'a':'b';hrSet(d,w,v)}
  const k=sl.querySelector(w==='a'?'.hk.s':'.hk.e');k.classList.add('drag');drag={sl,d,w,k};try{sl.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
 document.addEventListener('pointermove',e=>{if(!drag)return;hrSet(drag.d,drag.w,valAt(drag.sl,e.clientX));e.preventDefault()},{passive:false});
 const end=()=>{if(!drag)return;drag.k.classList.remove('drag');drag=null};
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
 document.addEventListener('keydown',e=>{const k=e.target.closest&&e.target.closest('.hk');if(!k)return;const st2={ArrowLeft:-15,ArrowDown:-15,ArrowRight:15,ArrowUp:15}[e.key];if(!st2)return;
  const d=+k.closest('.hxsl').dataset.hslide,w=k.dataset.hk;hrSet(d,w,toM($('#h'+d+w).value)+st2);e.preventDefault()});
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-hopen],[data-hstep],[data-hcopy],[data-hjump]');if(!t)return;e.stopPropagation();const q=t.dataset;
  if(q.hjump!=null){const b=document.querySelector(`[data-hopen="${q.hjump}"]`);if(b){const row=b.closest('.hxr');if(!row.classList.contains('open'))b.click();setTimeout(()=>row.scrollIntoView({behavior:'smooth',block:'center'}),380)}return}
  if(q.hopen!=null){const row=t.closest('.hxr'),c=$('#h'+q.hopen+'on');if(row.classList.contains('off')){c.checked=true;row.classList.remove('off');row.classList.add('open')}else row.classList.toggle('open');
   row.parentElement.querySelectorAll('.hxr.open').forEach(r=>{if(r!==row)r.classList.remove('open')});row.querySelectorAll('[data-hopen]').forEach(b=>b.setAttribute('aria-expanded',row.classList.contains('open')));
   if(row.classList.contains('open'))setTimeout(()=>{const r=row.getBoundingClientRect(),vh=innerHeight;if(r.bottom>vh-90)row.scrollIntoView({behavior:'smooth',block:'nearest'})},360);return}
  if(q.hstep){const m=/^(\d)([ab])(-?\d+)$/.exec(q.hstep);if(m){const d=+m[1],w=m[2],cur=toM($('#h'+d+w).value);hrSet(d,w,Math.round((cur+(+m[3]))/15)*15)}return}
  if(q.hcopy){const [d,which]=q.hcopy.split(':'),a=$('#h'+d+'a').value,b=$('#h'+d+'b').value;const days=which==='wd'?[0,1,2,3,4]:[0,1,2,3,4,5,6];
   days.forEach(i=>{if(i==+d)return;const x=$('#h'+i+'a'),y=$('#h'+i+'b'),c=$('#h'+i+'on');if(!x)return;x.value=a;y.value=b;c.checked=true;x.closest('.hxr').classList.remove('off');hrUpdate(i)});
   document.querySelectorAll('.hrs-pre .on').forEach(z=>z.classList.remove('on'));toast((which==='wd'?'Monday to Friday':'Every day')+' set to '+t12(toM(a))+' – '+t12(toM(b)))}},true)})();
// Session length as one segmented control.
const sessSeg=()=>`<div class="seg3">${[25,45,60].map(m=>`<button class="${D.sessLen===m?'on':''}" data-len="${m}"><b>${m}</b> min</button>`).join('')}</div><p class="hrs-hint">${'Each study session, followed by a short quiz.'}</p>`;
function readHours(){if(!$('#h0a'))return;replan();const days=[0,1,2,3,4,5,6].map(d=>{if(!$('#h'+d+'on').checked)return null;const a=toM($('#h'+d+'a').value),b=toM($('#h'+d+'b').value);return b-a>=30?[a,b]:null});
  D.hours.days=days;const w=days.slice(0,5).find(Boolean),e=days[5]||days[6];if(w)D.hours.wd=w.slice();if(e)D.hours.we=e.slice()}
const HOWTO_VID=`<div class="hvid"><video src="media/setup-guide.mp4?v=3" poster="media/setup-guide.jpg?v=3" controls playsinline preload="none"></video></div>`;
function iosStart(){
 if(st.iosDone)return `<div class="ios1 in" style="text-align:center;padding-top:60px"><img src="apple-touch-icon.png" alt="" style="width:92px;height:92px;border-radius:22px;box-shadow:0 20px 40px -18px rgba(34,64,106,.5)">
  <h1 style="margin-top:22px">Now open StudyFlow from your Home Screen</h1><p class="mute">Find the new StudyFlow icon and tap it. Set up there, and you can close this Safari tab.</p>
  <button class="lnk" style="margin-top:22px" data-act="iossafari">Set up in Safari instead</button></div>`;
 return `<div class="ios1 in"><button class="ios1skip" data-act="iossafari">Skip</button><div class="k">iPhone setup · 2 minutes</div><h1>Watch this first</h1>
 <p class="mute">See how to add StudyFlow to your Home Screen, set it up, and turn on reminders and alarms.</p>${HOWTO_VID}
 <ol class="isteps">${[['1','Tap the Share button','The square with an arrow in Safari. On iOS 26, tap ••• first.'],['2','Tap “Add to Home Screen”, then “Add”','Scroll down the list if you need to.'],['3','Open StudyFlow from the new icon','Set up there. Your plan, chats and reminders live in that app.']].map(([n,h,b])=>`<li><span class="isn">${n}</span><div><b>${h}</b><small>${b}</small></div></li>`).join('')}</ol>
 <div class="pnote" style="margin-top:14px">Set up from the Home Screen icon, not here in Safari. iPhone keeps the two apart, so anything set up in Safari won't move across.</div>
 <button class="pill full" style="margin-top:16px" data-act="iosgot">I've added it to my Home Screen</button>
 <button class="pill soft full" style="margin-top:8px" data-act="iossafari">Skip the video and set up</button></div>`}
function howtoSheet(){sheet(`<b style="font-size:20px">How to set up StudyFlow</b><p class="mute" style="font-size:13px;margin:4px 0 12px">Add it to your Home Screen, set it up, and turn on reminders and alarms.</p>${HOWTO_VID}<button class="pill full" style="margin-top:12px" data-act="closesheet">Done</button>`)}
document.addEventListener('ended',e=>{if(e.target.closest&&e.target.closest('.hvid')){D.howtoSeen=true;save()}},true);
function installSheet(){sheet(`<b style="font-size:20px">Add StudyFlow to your Home Screen</b><p class="mute" style="font-size:13px;margin:4px 0 14px">Then it opens full screen, like an app, and works offline.</p>${HOWTO_VID}<div style="height:4px"></div>
 <ol class="isteps">${[['1','Tap the Share button','The square with an arrow, at the bottom of Safari (or top right on iPad). On iOS 26, tap ••• first if you don\'t see it.'],['2','Choose "Add to Home Screen"','Scroll down the list if you need to.'],['3','Tap "Add"','Open StudyFlow from its new icon from now on.']].map(([n,h,b])=>`<li><span class="isn">${n}</span><div><b>${h}</b><small>${b}</small></div></li>`).join('')}</ol>
 <p class="mute" style="font-size:12px">Use Safari for this. Your study data stays on this phone.</p><button class="pill full" style="margin-top:6px" data-act="closesheet">Got it</button>`);D.installSeen=true;save()}

/* =====================================================================
   CALENDAR REMINDERS (.ics): classes, study sessions and quiet time
   ===================================================================== */
/* Encouraging nudges: a morning and an evening message a day, never the same twice in a row. */
const NUDGE_AM=[['Good morning, {name}','A fresh day, a fresh start. How about 25 minutes of {course} today?'],['Rise and shine, {name}!','Small steps every day beat cramming. Your plan for today is ready.'],
 ['{name}, your brain is fresh','Mornings are perfect for hard topics. Try {course} first.'],['New day, new wins','Take a 15-question quiz and see how much you really know.'],
 ['Hey {name}','Didn\'t get something in class? Donxy can explain it simply.'],['Today could be the day it clicks','Open StudyFlow and give {course} one focused session.'],
 ['One small step, {name}','Even 15 minutes counts. Your future self will thank you.']];
const NUDGE_PM=[['Quick one before bed?','A 15-minute review tonight makes tomorrow\'s class easier.'],['{name}, keep your streak alive','One short session today keeps your streak going.'],
 ['How was class today?','Tell Donxy what was hard and get it explained in plain words.'],['You\'re closer than you think','Every session moves your {course} mastery up. Keep going!'],
 ['Test yourself','15 quick questions on {course}. Can you beat your last score?'],['Proud of you, {name}','Showing up is the hardest part. Open StudyFlow and do just one thing.'],
 ['Exams come faster than we think','A little {course} today means much less stress later.']];
function nudgeText(pm,k){const L=pm?NUDGE_PM:NUDGE_AM,[t,b]=L[((k%L.length)+L.length)%L.length];
  const weak=D.subs.slice().sort((a,b)=>mast(a)-mast(b)),course=weak[k%Math.max(1,Math.min(2,weak.length))]||'your courses',name=(D.name||'friend').split(' ')[0];
  const f=x=>x.replace(/\{name\}/g,name).replace(/\{course\}/g,course);return [f(t),f(b)]}
function ics(){
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//StudyFlow//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:StudyFlow'];
 const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 const BY=['MO','TU','WE','TH','FR','SA','SU'];
 const dt=(d,m)=>{const t=dateOf(d);return t.getFullYear()+pad(t.getMonth()+1)+pad(t.getDate())+'T'+pad(Math.floor(m/60))+pad(m%60)+'00'};
 const ev=(uid,title,d,s,e,rule,alarm,desc)=>{L.push('BEGIN:VEVENT','UID:'+uid+'@studyflow','DTSTAMP:'+stamp,'DTSTART:'+dt(d,s),'DTEND:'+dt(d,e),'RRULE:'+rule,'SUMMARY:'+title.replace(/[,;]/g,' '));if(desc)L.push('DESCRIPTION:'+desc.replace(/[,;]/g,' '));
  // Two alerts, so a reminder is harder to miss: a few minutes before, and again right on time (both play the alert sound).
  const al=(m)=>L.push('BEGIN:VALARM','ACTION:AUDIO','TRIGGER:'+(m?'-PT'+m+'M':'PT0S'),'END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+title.replace(/[,;]/g,' '),'TRIGGER:'+(m?'-PT'+m+'M':'PT0S'),'END:VALARM');
  al(alarm||5);if(alarm)al(0);else al(0);L.push('END:VEVENT')};
 D.classes.forEach(c=>ev('c'+c.id,c.sub+' (class)',c.d,toM(c.s),toM(c.e),'FREQ=WEEKLY;BYDAY='+BY[c.d],10,c.room?'Room '+c.room:''));
 for(let d=0;d<7;d++)planDay(d).forEach((x,i)=>ev('s'+d+'-'+i+'-'+x.s,x.p?prepMsg(x.sub,d)[0]:'Study: '+x.sub,d,x.s,x.s+x.m,'FREQ=WEEKLY;BYDAY='+BY[d],0,x.p?prepMsg(x.sub,d)[1].replace(/[,;]/g,' '):'Open StudyFlow and start focus'));
 // Quiet time: today's verse in the alert itself, for the next 3 weeks.
 if(D.qt.on&&qtOn()){const q=toM(D.qt.time),base=new Date();base.setHours(0,0,0,0);
  for(let k=0;k<21;k++){const day=new Date(base.getTime()+k*864e5),ds=day.getFullYear()+pad(day.getMonth()+1)+pad(day.getDate()),v=QV()[qtIndexFor(Math.floor(Date.UTC(day.getFullYear(),day.getMonth(),day.getDate())/864e5))],tx=(v[1].replace(/[“”]/g,'')+' ('+v[0]+')').replace(/[,;]/g,' ');
   L.push('BEGIN:VEVENT','UID:qt'+ds+'@studyflow','DTSTAMP:'+stamp,'DTSTART:'+ds+'T'+pad(Math.floor(q/60))+pad(q%60)+'00','DTEND:'+ds+'T'+pad(Math.floor((q+10)/60))+pad((q+10)%60)+'00','SUMMARY:Quiet time · '+v[0].replace(/[,;]/g,' '),'DESCRIPTION:'+tx,'BEGIN:VALARM','ACTION:AUDIO','TRIGGER:PT0S','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+tx,'TRIGGER:PT0S','END:VALARM','END:VEVENT')}}
 // Encouragement for the next 3 weeks: 7:30 AM and 7:30 PM, a different message each time.
 if(D.nudges!==false){const base=new Date();base.setHours(0,0,0,0);const off=Math.floor(Math.random()*7);
  for(let k=0;k<21;k++){const day=new Date(base.getTime()+(k+1)*864e5),ds=day.getFullYear()+pad(day.getMonth()+1)+pad(day.getDate());
   [[450,0],[1170,1]].forEach(([m,pm])=>{const [t,b]=nudgeText(pm,k+off+pm*3);L.push('BEGIN:VEVENT','UID:n'+ds+pm+'@studyflow','DTSTAMP:'+stamp,'DTSTART:'+ds+'T'+pad(Math.floor(m/60))+pad(m%60)+'00','DTEND:'+ds+'T'+pad(Math.floor(m/60))+pad(m%60+5)+'00',
    'SUMMARY:'+t.replace(/[,;]/g,' '),'DESCRIPTION:'+b.replace(/[,;]/g,' '),'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+b.replace(/[,;]/g,' '),'TRIGGER:PT0S','END:VALARM','END:VEVENT')})}}
 // Holidays and special days for the next 3 months, with the greeting at 7:00 AM.
 {const t0=todayStr(),t1=todayStr(new Date(Date.now()+92*864e5));calItems().filter(x=>x.date>=t0&&x.date<=t1).forEach(x=>{const ds=x.date.replace(/-/g,'');
  L.push('BEGIN:VEVENT','UID:h'+ds+x.name.replace(/[^A-Za-z]/g,'').slice(0,12)+'@studyflow','DTSTAMP:'+stamp,'DTSTART:'+ds+'T070000','DTEND:'+ds+'T071000','SUMMARY:'+(x.name).replace(/[,;]/g,' '),'DESCRIPTION:'+x.msg.replace(/[,;]/g,' '),'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+x.msg.replace(/[,;]/g,' '),'TRIGGER:PT0S','END:VALARM','END:VEVENT')})}
 // Reminders Donxy found in notes (deadlines, tests, events, things to bring...).
 L.push(...rIcsEvents(D.rems||[],stamp));
 if(salahOn())L.push(...salahIcsEvents(stamp,30));
 L.push('END:VCALENDAR');return L.join('\r\n')}
async function exportIcs(){const n=(D.rems||[]).filter(r=>!r.done&&r.date>=todayStr()).length+D.classes.length+[0,1,2,3,4,5,6].reduce((a,d)=>a+planDay(d).length,0)+(D.qt.on&&qtOn()?21:0)+(D.nudges!==false?42:0);
 if(!n){notify('Nothing to add yet','Add classes or subjects first.');return}
 const blob=new Blob([ics()],{type:'text/calendar'}),file=new File([blob],'StudyFlow.ics',{type:'text/calendar'});
 sheet(`<b style="font-size:18px">Add ${n} reminders to Calendar</b><p class="mute" style="font-size:13px;margin:4px 0 12px">Your iPhone shows the events. Tap <b>Add All</b>, choose a calendar, and you're done. If you change your plan later, add them again (delete the old StudyFlow events first).</p>
 <a class="pill full" style="text-decoration:none;justify-content:center" id="icsgo" href="${URL.createObjectURL(blob)}" download="StudyFlow.ics">Open in Calendar</a>
 ${navigator.canShare?.({files:[file]})?`<button class="pill soft full" style="margin-top:8px" data-act="icsshare">Share the file instead</button>`:''}`);
 exportIcs.file=file}

/* =====================================================================
   BACKUP
   ===================================================================== */
function backup(){const blob=new Blob([JSON.stringify(D)],{type:'application/json'}),f=new File([blob],'StudyFlow-backup-'+todayStr()+'.json',{type:'application/json'});
 if(navigator.canShare?.({files:[f]}))navigator.share({files:[f],title:'StudyFlow backup'}).catch(()=>{});
 else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=f.name;a.click()}}
function restore(){const i=document.createElement('input');i.type='file';i.accept='application/json,.json';i.onchange=async()=>{try{const d=JSON.parse(await i.files[0].text());if(!d.v)throw 0;D=Object.assign(FRESH(),d);if(!Array.isArray(D.chats))D.chats=[];CHS.sig=null;mastFix();save();if(st.stage!=='app')st.stage=D.setupDone?'app':(D.name?'setup':'name');applyLook();render();notify('Backup restored','Welcome back, '+(D.name||'')+'!')}catch(e){notify('That file didn\'t work','Choose a StudyFlow backup file.')}};i.click()}

/* =====================================================================
   COURSE SLIDES: students upload lecture slides, Donxy reads them and writes
   well-explained notes. When that course comes up on the study timetable,
   the notes wait on the Up next card. Files live in IndexedDB on this phone.
   ===================================================================== */
if(!Array.isArray(D.decks))D.decks=[];
D.decks.forEach(x=>{if(x.status==='making')x.status='waiting'});
const SL={db:null,busy:false};
// Notes from slides: quality first (they're made once, in the background).
const SL_MODELS=['gemini-3.8-flash','gemini-3.5-flash-lite','gemini-3.1-flash-lite'];
function slDb(){if(SL.db)return SL.db;SL.db=new Promise((ok,no)=>{const r=indexedDB.open('sf-slides',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});return SL.db}
async function slPut(id,blob){const db=await slDb();return new Promise((ok,no)=>{const t=db.transaction('files','readwrite');t.objectStore('files').put(blob,id);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
// Recording pieces are also kept in memory until saved, so a failed save never loses a class.
const NMEM={};
async function slKeys(){const db=await slDb();return new Promise((ok,no)=>{const r=db.transaction('files').objectStore('files').getAllKeys();r.onsuccess=()=>ok(r.result||[]);r.onerror=()=>no(r.error)})}
async function slGet(id){if(NMEM[id])return NMEM[id];const db=await slDb();return new Promise((ok,no)=>{const r=db.transaction('files').objectStore('files').get(id);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function slDel(id){try{const db=await slDb();db.transaction('files','readwrite').objectStore('files').delete(id)}catch(e){}}
const deckFor=c=>{c=(c||'').toLowerCase();return D.decks.filter(x=>x.course.toLowerCase()===c)};
const readyDeck=c=>deckFor(c).filter(x=>x.status==='ready').sort((a,b)=>b.added-a.added)[0];
const makingDeck=c=>deckFor(c).find(x=>x.status==='making'||x.status==='waiting');

/* Reading PowerPoint and Word files: they are zip files of XML. */
async function unzip(buf,want){const v=new DataView(buf),u=new Uint8Array(buf),out={};let e=-1;
  for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-66000);i--)if(v.getUint32(i,true)===0x06054b50){e=i;break}
  if(e<0)throw new Error('Not a valid file');
  let p=v.getUint32(e+16,true);const n=v.getUint16(e+10,true),dec=new TextDecoder();
  for(let k=0;k<n&&v.getUint32(p,true)===0x02014b50;k++){
    const meth=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),lo=v.getUint32(p+42,true);
    const name=dec.decode(u.subarray(p+46,p+46+nl));p+=46+nl+xl+cl;if(!want(name))continue;
    const st0=lo+30+v.getUint16(lo+26,true)+v.getUint16(lo+28,true),raw=u.slice(st0,st0+cs);
    out[name]=meth===0?dec.decode(raw):await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()}
  return out}
const xmlText=(x,tag)=>x.split(new RegExp(`</${tag}:p>`)).map(par=>[...par.matchAll(new RegExp(`<${tag}:t(?: [^>]*)?>([^<]*)</${tag}:t>`,'g'))].map(m=>m[1]).join('')).filter(s=>s.trim())
  .join('\n').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
async function officeText(blob,name){const buf=await blob.arrayBuffer();
  if(/\.pptx$/i.test(name)){const f=await unzip(buf,n=>/^ppt\/slides\/slide\d+\.xml$/.test(n));
    return Object.keys(f).sort((a,b)=>parseInt(a.match(/\d+/))-parseInt(b.match(/\d+/))).map((k,i)=>`--- Slide ${i+1} ---\n`+xmlText(f[k],'a')).join('\n\n')}
  if(/\.xlsx$/i.test(name)){const f=await unzip(buf,n=>n==='xl/sharedStrings.xml'||/^xl\/worksheets\/sheet\d+\.xml$/.test(n));
    const dex=x=>x.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
    const ss=[...(f['xl/sharedStrings.xml']||'').matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m=>dex([...m[1].matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map(x=>x[1]).join('')));
    return Object.keys(f).filter(k=>k.includes('worksheets')).sort().map((k,si)=>`--- Sheet ${si+1} ---\n`+[...f[k].matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map(r=>
      [...r[1].matchAll(/<c r="([A-Z]+\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)].map(c=>{const ty=(c[2].match(/t="(\w+)"/)||[])[1],body=c[3]||'';
        const v=ty==='s'?ss[+((body.match(/<v>(\d+)<\/v>/)||[])[1])]:ty==='inlineStr'?dex([...body.matchAll(/<t[^>]*>([^<]*)<\/t>/g)].map(x=>x[1]).join('')):dex((body.match(/<v>([^<]*)<\/v>/)||[])[1]||'');
        return v?`${c[1]}: ${v}`:''}).filter(Boolean).join(' | ')).filter(Boolean).join('\n')).join('\n\n')}
  if(/\.docx$/i.test(name)){const f=await unzip(buf,n=>n==='word/document.xml');return xmlText(f['word/document.xml']||'','w')}
  return await blob.text()}
const SL_ACCEPT='application/pdf,image/*,.pptx,.docx,.txt,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain';

function slidesNotesPrompt(course){return `You are Donxy, the study tutor in StudyFlow, writing study notes for a university student in Ghana.
The student uploaded lecture slides for the course "${course}". Read every slide and turn them into well-explained notes.

Write the notes like this (use these headings with "## "):
## In one minute
3 to 5 sentences: what this lecture is about and why it matters.
## Key ideas, explained
Go through the slides' topics in order. For each topic, a short heading with "### ", then a clear explanation in plain words.
Explain anything the slides only list in bullet points. Use "- " for bullets, "1. " for steps, and **bold** for key terms.
For formulas or calculations, show the steps; write maths simply (x^2, sqrt(9), 3/4).
## Key terms
Each important term with a one-line meaning, as "- **Term**: meaning".
## Likely exam points
The 4 to 6 things most likely to be examined.
## Check yourself
5 short questions, then the answers under a line "Answers:".
## Helpful resources
Optional: 2 to 4 trusted resources on these exact topics (book title and author, or the name of an official site or free course).

Strict rules:
- The summary is built from these slides: every topic and key point comes from them. Do not add new topics that the slides don't cover.
- To help understanding you MAY add short examples, worked examples, analogies (Ghanaian ones are welcome) and useful resources,
  but only about the topics on the slides. Mark them clearly: start an example line with "Example:" and put resources under
  "## Helpful resources" (well-known textbooks, official documentation or free courses on these exact topics; no made-up links).
  Never change or contradict what the slides say.
- Cover EVERY major topic, heading, definition, formula, diagram label and key point in the slides, in the slides' order. Skip nothing important;
  leave out only decoration such as title pages, "thank you" slides and page numbers.
- Keep the slides' own technical terms, definitions and formulas exactly as written.
- Likely exam points and Check yourself questions must come only from what the slides cover.
- If a slide is unreadable or unclear, write "(Slide unclear)" for that part instead of guessing.
- No greeting and no closing question. Keep it focused on learning.`}

function slRefresh(){if(st.stage==='app'&&st.tab==='home'&&!document.querySelector('#tour')){const y=view.scrollTop;render();view.scrollTop=y}}
async function slidesMake(){if(SL.busy)return;SL.busy=true;
  try{while(navigator.onLine){const d=D.decks.find(x=>x.status==='waiting');if(!d)break;
    d.status='making';d.error='';save();slRefresh();
    try{const blob=await slGet(d.id);if(!blob)throw new Error('The file is missing from this phone. Please upload it again.');
      const parts=[];
      if(/pdf|image/.test(d.type)){const f=await shrink(blob);if(f.size>18e6)throw new Error('This file is too big. Try a PDF under 18 MB.');parts.push({inlineData:{data:await fileB64(f),mimeType:f.type||d.type}})}
      else{const t=(await officeText(blob,d.name)).trim();if(t.length<20)throw new Error('Donxy couldn\'t find any text in this file. Try saving it as a PDF.');parts.push({text:'SLIDES:\n'+t.slice(0,60000)})}
      parts.push({text:`These are my lecture slides for ${d.course} ("${d.name}"). Turn them into clear study notes I can learn from.`});
      await dxSdk();let txt='',err=null,retried=-1;
      // Every model is resting after hitting its limit: keep the slides waiting and try again when one is free.
      const freeAt=Math.min(...SL_MODELS.map(m=>DX_COOL[m]||0));
      if(freeAt>Date.now()){d.status='waiting';save();slRefresh();setTimeout(slidesMake,freeAt-Date.now()+jitter(5000));break}
      for(let k=0;k<SL_MODELS.length;k++){err=null;
        if(DX_COOL[SL_MODELS[k]]>Date.now())continue;
        try{const m=DX.sdk.getGenerativeModel(DX.ai,{model:SL_MODELS[k],systemInstruction:slidesNotesPrompt(d.course),generationConfig:Object.assign({temperature:0.15,maxOutputTokens:32000},DX.noThink?{}:{thinkingConfig:{thinkingLevel:dxThink(SL_MODELS[k])}})},{timeout:180000});
          txt=(await m.generateContent(parts)).response.text();break}
        catch(e){err=e;
          if(!DX.noThink&&/thinking/i.test(String(e&&e.message))){DX.noThink=true;k--;continue}
          if(/quota|429|resource_exhausted|rate/i.test(String(e&&e.message)))DX_COOL[SL_MODELS[k]]=Date.now()+jitter(60000);
          if(/quota|429|resource_exhausted|rate/i.test(String(e&&e.message))&&retried!==k){retried=k;const w=+(String(e.message).match(/retry in ([0-9.]+)s/i)||[])[1];
            await new Promise(r=>setTimeout(r,Math.min(20000,Math.max(3000,(w||5)*1000))));k--;continue}
          if(!worthErr(e))break}}
      if(!txt&&err){throw new Error(dxFriendly(err)+' ('+dxCode(err)+')')}
      txt=tidyAnswer(txt).split('\n').filter(l=>!l.trim().startsWith(PIC)).join('\n').trim();
      if(!txt)throw new Error('Donxy couldn\'t read anything in this file.');
      d.notes=txt;d.status='ready';save();notify('Your notes are ready',d.course+' · '+d.name)}
    catch(e){d.status='failed';d.error=dxScrub(e.message)||'Something went wrong.';save()}
    slRefresh()}}
  finally{SL.busy=false}}
addEventListener('online',()=>slidesMake());

function slidesUpload(course){let inp=$('#slf');if(!inp){inp=document.createElement('input');inp.type='file';inp.id='slf';inp.hidden=true;document.body.appendChild(inp)}
  inp.accept=SL_ACCEPT;inp.value='';inp.onchange=()=>{const f=inp.files&&inp.files[0];if(f)slidesPickCourse(f,course)};inp.click()}
function slidesPickCourse(file,course){SL.file=file;const nx=nextSession(),pre=course||(nx&&nx.sub)||D.subs[0]||'';
  sheet(`<b style="font-size:18px">Which course are these slides for?</b><p class="mute" style="font-size:13px;margin:4px 0 12px">${esc(file.name)}</p>
  ${D.subs.length?`<div class="chips" style="flex-wrap:wrap">${D.subs.map(s=>`<button class="chip ${s===pre?'on':''}" data-slcourse="${esc(s)}">${esc(s)}</button>`).join('')}</div>`:''}
  <input id="slcx" placeholder="Or type the course name" autocomplete="off" style="width:100%;margin-top:12px;padding:12px 14px;border-radius:14px;border:1px solid var(--line);font:inherit;background:var(--card,#fff);color:inherit">
  <button class="pill full" style="margin-top:14px" data-act="slsave">Give to Donxy</button>`);SL.course=pre}
async function slidesSave(){const typed=($('#slcx')?.value||'').trim(),course=typed||SL.course,f=SL.file;
  if(!course){toast('Pick a course first');return}if(!f){closeSheet();return}
  if(f.size>60e6){toast('That file is too big (over 60 MB).');return}
  const id='d'+Date.now().toString(36),type=f.type||(/\.pdf$/i.test(f.name)?'application/pdf':'');
  try{await slPut(id,f)}catch(e){toast('Couldn\'t save the file on this phone. Free up some space and try again.');return}
  if(typed)addSub(typed);
  D.decks.push({id,course,name:f.name||'Slides',type,added:Date.now(),status:'waiting',notes:'',error:''});save();SL.file=null;closeSheet();
  notify('Slides added',navigator.onLine?'Donxy is reading them and writing your notes.':'Donxy will write your notes when you\'re back online.');
  slRefresh();slidesMake()}

/* Home card: the big, easy-to-find button. */
function slidesCard(){if(!aiOK())return '';const n=D.decks.length,r=D.decks.filter(x=>x.status==='ready').length,mk=D.decks.some(x=>x.status==='making'||x.status==='waiting');
  return `<div class="slidesc in"><div class="row" style="gap:12px"><span class="slic">${ic('doc',20)}</span><div style="flex:1;min-width:0"><b style="font-size:16px">Course slides</b>
  <div class="mute" style="font-size:12.5px">${n?`${r} of ${n} ready${mk?' · Donxy is writing notes…':''}`:'Upload your lecture slides. Donxy turns them into clear notes for each study session.'}</div></div></div>
  <div class="row" style="gap:8px;margin-top:12px"><button class="pill" style="flex:1;justify-content:center" data-act="slup">${ic('plus',16)} Upload slides</button></div>${n?`<button class="slmine" data-act="slopen"><span>${ic('doc',20)}</span><span class="t"><b>My slides &amp; summaries</b><small>${n} file${n>1?'s':''} · open, read or download as PDF or Word</small></span><i>›</i></button>`:''}</div>`}
/* Easy to find from anywhere: Learn, Me and Plan all link here. */
function slidesLink(){const n=D.decks.length;if(!aiOK()||!n)return '';return `<button class="slmine solo in" data-act="slopen2"><span>${ic('doc',20)}</span><span class="t"><b>My slides &amp; summaries</b><small>${n} file${n>1?'s':''} · open, read or download as PDF or Word</small></span><i>›</i></button>`}
function upNextNotes(course){const r=readyDeck(course);if(r)return `<button class="unotes" data-deck="${r.id}"><span>${ic('doc',20)}</span><span style="flex:1;text-align:left"><b>Your notes for this session</b><small>From ${esc(r.name)}</small></span><span>›</span></button>`;
  const m=makingDeck(course);if(m)return `<div class="unotes"><span></span><span style="flex:1"><b>Donxy is preparing your notes…</b><small>From ${esc(m.name)}</small></span></div>`;
  return `<button class="unotes ghost" data-act="slup" data-slfor="${esc(course)}"><span>${ic('doc',20)}</span><span style="flex:1;text-align:left"><b>Add slides for ${esc(course)}</b><small>Donxy will explain them for this session</small></span><span>+</span></button>`}

/* Slides screen and notes reader */
function slidesScreen(){const sv=st.sv;
  if(sv.deck){const d=D.decks.find(x=>x.id===sv.deck);if(!d){st.sv={};return slidesScreen()}
    return `<div class="row" style="gap:12px;margin-top:4px"><button class="ibtn" data-act="slback" aria-label="Back">${ic('back',18)}</button><div style="min-width:0;flex:1"><b style="font-size:17px">${esc(d.course)}</b><div class="mute" style="font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">Notes from ${esc(d.name)}</div></div>
    ${d.status==='ready'?`<button class="pill soft" style="padding:8px 14px;font-size:13px;color:var(--violet)" data-act="slshare">Share</button>`:''}</div>
    <div class="sltabs"><button class="${sv.view!=='file'?'on':''}" data-slview="notes">Summary</button><button class="${sv.view==='file'?'on':''}" data-slview="file">My slides</button></div>
    ${sv.view==='file'?slFileView(d):d.status==='ready'?`<button class="sldl" data-act="sldl"><span>${ic('dl',18)}</span><b>Download summary</b><small>PDF or Word</small></button><div class="card in notes" style="margin-top:12px;padding:16px 18px">${fmt(d.notes)}</div><p class="mute" style="font-size:12px;margin-top:10px">Written by Donxy from your slides. Check anything important against your lecture notes.</p>
     <button class="pill soft full" style="margin-top:6px" data-ask-notes="${d.id}">Ask Donxy about these notes</button>`
     :d.status==='failed'?`<div class="card in" style="margin-top:14px;padding:16px"><b>Donxy couldn't make these notes</b><div class="mute" style="font-size:13px">${esc(d.error)}</div><button class="pill full" style="margin-top:10px" data-slretry="${d.id}">Try again</button></div>`
     :`<div class="card in" style="margin-top:14px;padding:16px"><b>Donxy is reading your slides…</b><div class="mute" style="font-size:13px">${navigator.onLine?'This usually takes under a minute. You can leave this page.':'You\'re offline. Donxy will write the notes when you\'re back online.'}</div></div>`}`}
  const cs=[...new Set(D.decks.map(x=>x.course))].sort();
  return `<div class="row" style="gap:12px;margin-top:4px"><button class="ibtn" data-act="slback" aria-label="Back">${ic('back',18)}</button><div style="flex:1"><b style="font-size:17px">My slides &amp; summaries</b><div class="mute" style="font-size:12px">Tap a file to read its summary, see your slides, or download</div></div></div>
  <button class="pill full" style="margin-top:14px;justify-content:center" data-act="slup">${ic('plus',16)} Upload slides</button>
  <p class="mute" style="font-size:12px;margin:8px 2px 0">PDF, PowerPoint (.pptx), Word (.docx) or photos of slides. Files stay on this phone; Donxy reads them online to write your notes.</p>
  ${cs.length?cs.map(c=>`<h2>${esc(c)}</h2>`+deckFor(c).sort((a,b)=>b.added-a.added).map(d=>`<div class="card row in" style="padding:12px 14px;margin-bottom:8px;gap:12px" data-lp="deck" data-lpid="${d.id}">
    <button style="flex:1;min-width:0;text-align:left;display:flex;flex-direction:column" data-deck="${d.id}"><b style="font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(d.name)}</b>
    <span class="mute" style="font-size:12px">${{ready:'Summary ready · tap to read or download',making:'Donxy is writing notes…',waiting:navigator.onLine?'Waiting for Donxy…':'Waiting for internet…',failed:'Couldn\'t make notes · tap for details'}[d.status]}</span></button>
    ${d.status==='failed'?`<button class="ibtn" data-slretry="${d.id}" aria-label="Try again">${ic('reset',16)}</button>`:''}<button class="ibtn" data-sldel="${d.id}" aria-label="Delete">✕</button></div>`).join('')).join('')
   :`<div class="card in" style="margin-top:14px;padding:16px"><b>No slides yet</b><div class="mute" style="font-size:13px">Upload the slides from any lecture. When that course is on your study timetable, Donxy's notes will be waiting on your Up next card.</div></div>`}`}

/* Click handling for the slides feature. Returns true when it handled the click. */
/* The uploaded file itself: pictures and PDFs show here; any file can be opened or shared. */
function slFileView(d){const u=SL.url&&SL.url.id===d.id?SL.url.u:null;
  if(!u){slGet(d.id).then(b=>{if(!b){SL.url={id:d.id,u:'none'};render();return}SL.url&&SL.url.u!=='none'&&URL.revokeObjectURL(SL.url.u);SL.url={id:d.id,u:URL.createObjectURL(b),type:b.type||d.type};render()}).catch(()=>{});
    return `<div class="card in" style="margin-top:14px;padding:16px"><b>Opening your slides…</b></div>`}
  if(u==='none')return `<div class="card in" style="margin-top:14px;padding:16px"><b>This file isn't on this phone any more</b><div class="mute" style="font-size:13px">It may have been cleared with the browser's data. The summary is still here.</div></div>`;
  const type=SL.url.type||'',img=/^image\//.test(type),pdf=/pdf/.test(type)||/\.pdf$/i.test(d.name);
  return `<div class="slfile">${img?`<img src="${u}" alt="${esc(d.name)}">`:pdf?`<iframe src="${u}#view=FitH" title="${esc(d.name)}"></iframe>`:`<div class="slfile-doc"><span>${/pptx?$/i.test(d.name)?'':/docx?$/i.test(d.name)?'':''}</span><b>${esc(d.name)}</b><small>Open it in PowerPoint, Word, Google Slides or Files.</small></div>`}</div>
   <div class="row" style="gap:8px;margin-top:10px"><a class="pill full" style="text-decoration:none;justify-content:center" href="${u}" target="_blank" rel="noopener" download="${esc(d.name)}">Open full screen</a><button class="pill full soft" data-act="slfshare">Share file</button></div>`}
function slidesClick(d,t){
  if(d.sldlas){const x=D.decks.find(x=>x.id===st.sv.deck);if(!x)return true;closeSheet();const md=`# ${x.course}: summary\n\n*From ${x.name}, written by Donxy in StudyFlow*\n\n`+x.notes,q=x.course+' summary';
    toast(d.sldlas==='pdf'?'Making your PDF…':'Making your Word file…');(d.sldlas==='pdf'?savePdf:saveDocx)(md,q,safeName(x.course+' - Summary - '+x.name.replace(/\.[a-z0-9]+$/i,'')+' - '+fileDate(x.at||x.id)).slice(0,90));return true}
  if(d.slview){st.sv=Object.assign({},st.sv,{view:d.slview});render();return true}
  if(ttClick(d)||chatClick(d))return true;
  if(d.slcourse){SL.course=d.slcourse;document.querySelectorAll('[data-slcourse]').forEach(b=>b.classList.toggle('on',b===t));const x=$('#slcx');if(x)x.value='';return true}
  if(d.deck){st.sv={deck:d.deck};st.tab='home';st.stage='app';render();view.scrollTop=0;return true}
  if(d.sldel){if(confirm('Delete these slides and their notes from this phone?')){D.decks=D.decks.filter(x=>x.id!==d.sldel);slDel(d.sldel);save();render()}return true}
  if(d.slretry){const x=D.decks.find(x=>x.id===d.slretry);if(x){x.status='waiting';x.error='';save();render();slidesMake()}return true}
  if(d.askNotes){const x=D.decks.find(x=>x.id===d.askNotes);if(x){st.sv=null;go('donxy');dxAsk(`I'm studying ${x.course}. Here are my notes from the slides "${x.name}":\n\n${x.notes.slice(0,6000)}\n\nExplain the hardest idea in these notes more simply.`)}return true}
  switch(d.act){
    case 'slup':slidesUpload(d.slfor);return true;
    case 'slsave':slidesSave();return true;
    case 'slopen':st.sv={};render();view.scrollTop=0;return true;
    case 'slback':st.sv=st.sv&&st.sv.deck?{}:null;render();view.scrollTop=0;return true;
    case 'sldl':{const x=D.decks.find(x=>x.id===st.sv.deck);if(!x)return true;
      sheet(`<b class="shtt">Download your summary</b><p class="mute" style="font-size:13px;margin:-4px 0 14px">${esc(x.course)} · notes from ${esc(x.name)}</p>
      <div class="sldlc"><button data-sldlas="pdf"><span>${ic('doc',20)}</span><b>PDF</b><small>Best for reading and printing</small></button><button data-sldlas="docx"><span>${ic('doc',20)}</span><b>Word</b><small>Edit it and add your own notes</small></button></div>`);return true}
    case 'slfshare':{const x=D.decks.find(x=>x.id===st.sv.deck);if(!x)return true;slGet(x.id).then(b=>{if(!b)return;const f=new File([b],x.name,{type:b.type||x.type});
      if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:x.name}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=x.name;a.click()}});return true}
    case 'slshare':{const x=D.decks.find(x=>x.id===st.sv.deck);if(!x)return true;const txt=`${x.course}: notes from ${x.name} (StudyFlow · Donxy)\n\n`+x.notes;
      if(navigator.share)navigator.share({title:x.course+' notes',text:txt}).catch(()=>{});else navigator.clipboard?.writeText(txt).then(()=>toast('Notes copied'));return true}}
  return false}
setTimeout(slidesMake,1500);

/* =====================================================================
   FIRST-TIME TOUR: spotlight + coach card (same as the prototype)
   ===================================================================== */
const TOUR=[
 // Short on purpose: one stop per idea, two sentences each, about 13 stops in five parts.
 {sel:'.pg > .row.in',tab:'home',sec:'Home',t:'Your day at a glance',p:'Every focus session and quiz earns XP, and every 300 XP takes you up a level. Tap Focus for a study timer any time.'},
 {sel:'.askrow',tab:'home',sec:'Home',ai:1,t:'Ask Donxy, or take notes',p:'Ask anything, or snap a worksheet and Donxy solves it step by step. Tap Notes to record a class, and Donxy writes the notes for you.'},
 {sel:'.npill',tab:'home',sec:'Home',shs:1,t:'Your notes',p:'Write class notes with simple tools. Any date you write down, like a test, becomes a reminder by itself.'},
 {sel:'.next',tab:'home',sec:'Home',t:'Your next study session',p:'StudyFlow fits study time around your classes. Add your slides and Donxy explains them, then tap Start focus for a timer and a quick quiz.',ps:'StudyFlow fits study time around your classes. Tap Start focus for a timer, then a quick quiz, and watch your mastery grow.'},
 {sel:'.qzcard',tab:'home',sec:'Home',ai:1,t:'Quiz me, your way',p:'Multiple choice or written answers on any course, with every answer explained. It works offline too.'},
 {sel:'.qtmini,.faithcard',tab:'home',sec:'Home',t:'Start the day calm',p:'Pick your faith for a short daily verse from the Bible or the Qur\'an, with a reminder at your chosen time. Or skip it.'},
 {sel:'.pdates',tab:'plan',sec:'Plan',t:'Six weeks, planned',p:'Tap any day to see its classes and study sessions, and tap a session to start a focus timer. Holidays, church and prayer times are planned around.'},
 {sel:'[data-ptab=tasks]',tab:'plan',sec:'Plan',t:'Never miss a deadline',p:'Donxy spots tests, assignments and events in your notes and adds them here with reminders, even offline.',ps:'Tests, assignments and events you write in your notes become tasks here with reminders, even offline.'},
 {sel:'.olcard',tab:'plan',sec:'Plan',uni:1,t:'Add your course outlines',p:'Upload the outline each lecturer gave you, and Learn follows only the topics they teach.'},
 {sel:'.lx-car',tab:'learn',sec:'Learn',t:'Lessons picked for you',p:'Your weakest courses come first. Or search any topic at the top.',ps:'Your weakest subjects come first. Or search any topic at the top.'},
 {sel:'.lx-list',tab:'learn',sec:'Learn',t:'Every course, four ways in',p:'Open a course and pick Start here, Core lesson, Examples or Past questions, from Ghanaian and African teachers first. Each course has its own quiz too.',ts:'Every subject, topic by topic',ps:'Each subject follows the GES syllabus for SHS 1, 2 and 3. Open one and pick a lesson, from Ghanaian and African teachers first. Each subject has its own quiz too.'},
 {sel:'#dock .fabw',sec:'Donxy',ai:1,t:'Meet Donxy, your tutor',p:'Explain a topic, solve a problem, write a document for Word or PDF, or find a picture. Add a photo or PDF with the paperclip, and check important answers.'},
 {sel:'#dock .fabw',sec:'Solve',shs:1,t:'Stuck on a question? Solve it',p:'Type a sum, equation, formula or chemical equation and see every step, even with your data off. There are calculators for each subject too. Quizzes are on Home and in Learn.'},
 {sel:'.ms2',tab:'me',sec:'Me',t:'Watch your mastery grow',p:'Every course starts at 0% and grows as you study and take quizzes. Tap your picture above to change your name or photo.',ps:'Every subject starts at 0% and grows as you study and take quizzes. Tap your picture above to change your name or photo.'},
 {sel:'.meset',n:1,tab:'me',sec:'Me',t:'Make StudyFlow yours',p:'Turn on alarm-style reminders, change your style or dark mode, and back up your data. You can replay this tour from Me any time.'},
];
// Steps that apply to this student (Donxy or not, SHS or university), so the counter is right.
const tourSteps=()=>TOUR.filter(x=>!(x.ai&&!aiOK())&&!(x.shs&&aiOK())&&!(x.uni&&isSHS()));
const tourEl=step=>{const L=[...$('#screen').querySelectorAll(step.sel)].filter(e=>e.getClientRects().length);return L[step.n||0]};
function startTour(){st.sv=null;go('home');st.tourI=0;st.tourDir=1;setTimeout(showTour,400)}
function endTour(done){$('#tour')?.remove();D.tourDone=true;save();if(done){confetti();notify("You're all set!","Replay the tour any time from Me")}if(IOS&&!STANDALONE&&!D.installSeen)setTimeout(installSheet,2200)}
function showTour(){
 const TS=tourSteps(),i=st.tourI,step=TS[i],scr=$('#screen');if(!step){if(i<0){st.tourI=0;return showTour()}endTour(true);return}
 if(step.tab&&st.tab!==step.tab){$('#tour')?.remove();if(step.tab!=='donxy')$('#chatin').hidden=true;go(step.tab);view.scrollTop=0;setTimeout(showTour,450);return}
 const el=tourEl(step);if(!el){st.tourI+=st.tourDir||1;showTour();return}
 if(!step.sel.startsWith('#dock')&&step.sel!=='#chatin'){const r0=el.getBoundingClientRect(),v=view.getBoundingClientRect();if(r0.top<v.top+60||r0.bottom>v.bottom-200)view.scrollTop+=r0.top-v.top-110}
 let t=$('#tour');if(!t){scr.insertAdjacentHTML('beforeend','<div class="tour" id="tour"><div class="hole"></div><div class="tip"></div></div>');t=$('#tour')}
 const sr=scr.getBoundingClientRect(),r=el.getBoundingClientRect(),pad=8,hole=t.querySelector('.hole'),tip=t.querySelector('.tip');
 const top=r.top-sr.top-pad,left=r.left-sr.left-pad,w=r.width+pad*2,h=r.height+pad*2;
 Object.assign(hole.style,{top:top+'px',left:left+'px',width:w+'px',height:h+'px',borderRadius:step.sel.includes('fabw')?'50%':'22px'});
 const last=i===TS.length-1,secs=[...new Set(TS.map(x=>x.sec))],si=TS.filter(x=>x.sec===step.sec),k=si.indexOf(step)+1;
 tip.innerHTML=`${step.sel.includes('fabw')||step.sec==='Donxy'?`<span class="dx">${DONXY()}</span>`:''}<div class="thd"><span class="k">${step.sec}</span><span class="tn">${k} of ${si.length}</span></div>
  <div class="tsecs">${secs.map(sx=>`<i class="${sx===step.sec?'on':secs.indexOf(sx)<secs.indexOf(step.sec)?'done':''}"><u style="width:${sx===step.sec?Math.round(k/si.length*100):0}%"></u></i>`).join('')}</div>
  <b>${!aiOK()&&step.ts||step.t}</b><p>${!aiOK()&&step.ps||step.p}</p>
  <div class="row2">${last?'':'<button class="skip" data-act="tourskip">Skip tour</button>'}<span class="tsp"></span>${i?'<button class="tback" data-act="tourback" aria-label="Back">'+ic('back',18)+'</button>':''}<button class="go" data-act="tournext">${last?"Let's go":'Next'}</button></div>`;
 const below=top+h+12,tipH=tip.offsetHeight||200;
 tip.style.top=(below+tipH<sr.height-10?below:Math.max(14,top-tipH-12))+'px';
}
function tourClick(d){if(d.act==='tournext'){st.tourI++;st.tourDir=1;showTour();return true}if(d.act==='tourback'){st.tourI=Math.max(0,st.tourI-1);st.tourDir=-1;showTour();return true}if(d.act==='tourskip'){endTour(false);return true}if(d.act==='tour'){startTour();return true}return false}

/* =====================================================================
   TIMETABLE UPLOAD: a photo, screenshot, PDF, Word, Excel, PowerPoint or text
   file of the school timetable. Donxy reads it and the student checks the classes.
   ===================================================================== */
const TT_ACCEPT='image/*,application/pdf,.pdf,.docx,.pptx,.xlsx,.csv,.txt,text/plain,text/csv,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
function ttUpCard(){return `<button class="card row in ttup" data-act="ttup"><span class="slic">${ic('plan',20)}</span><span style="flex:1;text-align:left"><b style="font-size:15px">Upload your timetable</b><small class="mute" style="display:block;font-size:12.5px">Photo, screenshot, PDF, Word, Excel or PowerPoint. Donxy reads it for you.</small></span><span class="pill sm">Upload</span></button>`}
function ttUpload(){let inp=$('#ttf');if(!inp){inp=document.createElement('input');inp.type='file';inp.id='ttf';inp.hidden=true;document.body.appendChild(inp)}
  inp.accept=TT_ACCEPT;inp.value='';inp.onchange=()=>{const f=inp.files&&inp.files[0];if(f)ttRead(f)};inp.click()}
function ttPrompt(){return `You read university and school timetables (any layout: grids, lists, tables, photos, screenshots).
List every class the student has in the week. Reply with JSON only: one short array per class, in this exact order
[day, course, code, start, end, room], like this:
{"c":[["Mon","Introduction to Programming","CSC 101","08:00","09:50","LT 2"]]}
Rules:
- One entry per class per day. If a class repeats on several days, give one entry for each day.
- day is Mon, Tue, Wed, Thu, Fri, Sat or Sun. Times are 24-hour HH:MM. If a time is like "8-10", it means 08:00 to 10:00.
- If a cell spans several time slots, use the first slot's start and the last slot's end.
- course is the course title if shown, otherwise the course code. code is "" if there is none. room is "" if not shown.
- Leave out breaks, lunch, "free", chapel/assembly unless it's a real class.${D.subs.length?`
- The student's courses are: ${D.subs.join('; ')}. When a class is clearly one of these, use that exact name as course.`:''}
- If the timetable is for many groups or programmes, use only the rows that are clearly for one group; if you can't tell, include all.
- If you can't find a timetable, reply {"c":[]}. No other text.`}
async function ttRead(f){
  if(!navigator.onLine){notify('You\'re offline','Connect to the internet to read your timetable, or type it in.');return}
  if(/\.xls$|\.doc$|\.ppt$/i.test(f.name)){notify('Old file type','Please save it as PDF (or .xlsx, .docx, .pptx) and upload again.');return}
  sheet(`<div style="text-align:center;padding:18px 6px"><div class="tdots ttspin"><i></i><i></i><i></i></div><b style="display:block;margin-top:12px;font-size:17px">Donxy is reading your timetable…</b><p class="mute" style="font-size:13px" id="ttstep">${esc(f.name||'Photo')} · getting it ready</p><div class="ttbar"><i id="ttbar"></i></div></div>`);
  const t0=Date.now(),STEPS=['Getting it ready','Reading the days and times','Finding your courses','Matching rooms and times','Almost there'];
  const tick=setInterval(()=>{const s2=(Date.now()-t0)/1000,el=$('#ttstep'),bar=$('#ttbar');if(!el){clearInterval(tick);return}el.textContent=STEPS[Math.min(STEPS.length-1,Math.floor(s2/4))]+' · '+Math.round(s2)+'s';if(bar)bar.style.width=Math.min(94,100*(1-Math.exp(-s2/9)))+'%'},500);
  try{const parts=[];
    if(/^image\//.test(f.type)||/\.pdf$/i.test(f.name)||f.type==='application/pdf'){const g=await ttShrink(f);if(g.size>18e6)throw new Error('This file is too big. Try a photo or a PDF under 18 MB.');parts.push({inlineData:{data:await fileB64(g),mimeType:g.type||'application/pdf'}})}
    else{const t=(await officeText(f,f.name||'')).trim();if(t.length<10)throw new Error('Donxy couldn\'t find any writing in this file. Try a photo or PDF of it.');parts.push({text:'TIMETABLE FILE ('+(f.name||'')+'):\n'+t.replace(/[ \t]+/g,' ').slice(0,40000)})}
    parts.push({text:'Here is my timetable. List all my classes as JSON.'});
    await dxSdk();let txt='',err=null;
    // Two readers at once: the careful model, and a quick one that starts if the first is slow. The first good answer wins.
    const ask=(name,ms)=>{const gc={temperature:0,maxOutputTokens:6000,responseMimeType:'application/json'};if(!DX.noThink)gc.thinkingConfig={thinkingLevel:/lite/.test(name)?'MINIMAL':'LOW'};
      return DX.sdk.getGenerativeModel(DX.ai,{model:name,systemInstruction:ttPrompt(),generationConfig:gc},{timeout:ms}).generateContent(parts).then(r=>{const t=r.response.text();if(!ttParse(t).length)throw new Error('empty');return t})
        .catch(e=>{err=err&&err.message!=='empty'?err:e;if(/quota|429|resource_exhausted/i.test(String(e.message)))DX_COOL[name]=Date.now()+jitter(60000);if(!DX.noThink&&/thinking/i.test(String(e.message)))DX.noThink=true;throw e})};
    const ok=SL_MODELS.filter(n=>!(DX_COOL[n]>Date.now()));
    const strong=ok[0],quick=ok.find(n=>/lite/.test(n)&&n!==strong);
    if(strong){const runs=[ask(strong,45000)];
      if(quick)runs.push(new Promise((res,rej)=>setTimeout(()=>ask(quick,35000).then(res,rej),7000)));
      try{txt=await Promise.any(runs)}catch(e){}
      // Both failed: one last try with any other model.
      if(!txt)for(const n of ok.filter(n=>n!==strong&&n!==quick)){try{txt=await ask(n,40000);break}catch(e){}}}
    clearInterval(tick);
    if(!txt&&!err)throw new Error('Donxy is very busy right now. Please try again in a minute.');
    if(!txt)throw new Error(err&&err.message==='empty'?'Donxy couldn\'t find any classes in this file. Try a clearer photo, or type them in.':dxFriendly(err)+' ('+dxCode(err)+')');
    const rows=ttParse(txt);if(!rows.length)throw new Error('Donxy couldn\'t find any classes in this file. Try a clearer photo, or type them in.');
    st.ttRows=rows;ttReview()}
  catch(e){clearInterval(tick);sheet(`<b style="font-size:17px">Couldn't read the timetable</b><p class="mute" style="font-size:13px;margin:6px 0 14px">${esc(dxScrub(e.message)||'Something went wrong.')}</p><button class="pill full" data-act="ttup">Try another file</button><button class="pill soft full" style="margin-top:8px" data-act="ttmanual">Type it in instead</button>`)}}
// Timetable pictures: big enough to read every cell, small enough to send fast.
async function ttShrink(f){if(!f.type.startsWith('image/')||f.size<4e5)return f;
  try{const img=await createImageBitmap(f),k=Math.min(1,2000/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
    const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));return b&&b.size<f.size?b:f}catch(e){return f}}
function ttParse(txt){let j;try{j=JSON.parse(txt.replace(/^```(json)?|```$/g,'').trim())}catch(e){const m=txt.match(/\{[\s\S]*\}/);try{j=JSON.parse(m?m[0]:'{}')}catch(e2){j={}}}
  const tm=x=>{const m=String(x||'').match(/(\d{1,2})[:.]?(\d{2})?\s*(am|pm)?/i);if(!m)return null;let h=+m[1],mi=+(m[2]||0);const ap=(m[3]||'').toLowerCase();if(ap==='pm'&&h<12)h+=12;if(ap==='am'&&h===12)h=0;if(h>23||mi>59)return null;return hm(h*60+mi)};
  const seen=new Set();
  const raw=Array.isArray(j.c)?j.c.map(a=>Array.isArray(a)?{day:a[0],course:a[1],code:a[2],start:a[3],end:a[4],room:a[5]}:a):Array.isArray(j.classes)?j.classes:[];
  return raw.map(c=>{const d=DAYL.findIndex(x=>x.toLowerCase().startsWith(String(c.day||'').toLowerCase().slice(0,3)));
    let sub=String(c.course||c.code||'').trim().replace(/\s+/g,' ');const hit=D.subs.find(x=>x.toLowerCase()===sub.toLowerCase()||(c.code&&x.toLowerCase().includes(String(c.code).toLowerCase())));if(hit)sub=hit;
    return {d,s:tm(c.start),e:tm(c.end),sub,room:String(c.room||'').trim().slice(0,40),on:true}})
   .filter(r=>r.d>=0&&r.s&&r.e&&toM(r.e)>toM(r.s)&&r.sub.length>=2).filter(r=>{const k=[r.d,r.s,r.sub].join('|');if(seen.has(k))return false;seen.add(k);return true})
   .sort((a,b)=>a.d-b.d||toM(a.s)-toM(b.s))}
function ttReview(){const R=st.ttRows,n=R.filter(r=>r.on).length;
  sheet(`<b style="font-size:18px">Check your classes</b><p class="mute" style="font-size:13px;margin:4px 0 10px">Donxy found ${R.length} classes. Untick any that aren't yours.</p>
  <div style="max-height:52vh;overflow:auto;margin:0 -4px;padding:0 4px">${DAYS.map((dn,di)=>{const rs=R.map((r,i)=>[r,i]).filter(([r])=>r.d===di);if(!rs.length)return '';
    return `<small class="mute" style="font-weight:800;display:block;margin:10px 0 4px">${DAYL[di]}</small>`+rs.map(([r,i])=>`<button class="card row ttrow ${r.on?'on':''}" data-ttrow="${i}" style="width:100%;text-align:left;padding:10px 12px;margin-bottom:6px;gap:10px"><span class="ttck">${r.on?'✓':''}</span><span style="flex:1;min-width:0"><b style="font-size:14px;display:block">${esc(r.sub)}</b><small class="mute">${r.s} to ${r.e}${r.room?' · '+esc(r.room):''}</small></span></button>`).join('')}).join('')}</div>
  <button class="pill full" style="margin-top:12px" data-act="ttadd" ${n?'':'disabled'}>Add ${n} class${n===1?'':'es'}</button>`)}
function ttAdd(){const R=(st.ttRows||[]).filter(r=>r.on);if(!R.length)return;let n=0;
  R.forEach((r,i)=>{if(D.classes.some(c=>c.d===r.d&&c.s===r.s&&c.sub.toLowerCase()===r.sub.toLowerCase()))return;if(!D.subs.some(x=>x.toLowerCase()===r.sub.toLowerCase()))addSub(r.sub);
    D.classes.push({id:Date.now()+i,d:r.d,s:r.s,e:r.e,sub:r.sub,room:r.room});n++});
  st.ttRows=null;replan();save();closeSheet();render();notify(n?`${n} classes added`:'Already added',n?'StudyFlow will plan your study time around them.':'These classes were already in your timetable.')}
function ttClick(d){
  if(d.ttrow!=null){const r=st.ttRows&&st.ttRows[+d.ttrow];if(r){r.on=!r.on;const sc=document.querySelector('#sheet [style*="overflow:auto"]')?.scrollTop;ttReview();const el=document.querySelector('#sheet [style*="overflow:auto"]');if(el&&sc)el.scrollTop=sc}return true}
  if(d.act==='ttup'){ttUpload();return true}
  if(d.act==='ttadd'){ttAdd();return true}
  if(d.act==='ttmanual'){closeSheet();if(st.stage!=='setup'){st.tab='plan';st.addcls=true;st.stage='app';render()}return true}
  return false}
if(DBG)window.ttReadDbg=ttRead;

/* =====================================================================
   COURSE OUTLINE: the student uploads the outline their lecturer gave them.
   Donxy pulls out the topics, and Learn finds lessons for those topics only.
   Students without Donxy (SHS, under 18) type or paste the topics instead.
   ===================================================================== */
const outline=c=>(D.outlines||{})[c];
function olPrompt(c){return `You read course outlines (syllabus, course content, scheme of work) from university and senior high school lecturers.
The course is "${c}". List the topics the lecturer will teach, in the order given.
Reply with JSON only: {"t":["topic 1","topic 2"]}
Rules:
- Each topic is 2 to 7 words, in plain words a student would search on YouTube (for example "Pointers and references in C++", not "Week 5: Unit 3.2").
- Leave out admin items: assessment, grading, attendance, reading lists, office hours, exams, lecturer details.
- Merge tiny sub-points into their main topic. At most 25 topics.
- If you can't find any topics, reply {"t":[]}. No other text.`}
function olParse(txt){let j;try{j=JSON.parse(String(txt).replace(/^```(json)?|```$/g,'').trim())}catch(e){const m=String(txt).match(/\{[\s\S]*\}/);try{j=JSON.parse(m?m[0]:'{}')}catch(e2){j={}}}
  return olClean(Array.isArray(j.t)?j.t:[])}
function olClean(a){const seen=new Set();return a.map(x=>String(x||'').replace(/^\s*(week|wk|unit|topic|chapter|lecture|module)\s*\d+[a-z]?\s*[:.\-–)]*\s*/i,'').replace(/^\s*[\d.]+\s*[:.\-–)]*\s*/,'').replace(/^[•\-*·▪●○]\s*/,'').replace(/\s+/g,' ').trim().slice(0,70))
  .filter(x=>x.length>=3&&!/^(assessment|grading|attendance|reading|references|office hours|exam|mid-?sem|quiz|course (code|title|lecturer)|lecturer|credit)/i.test(x)).filter(x=>{const k=x.toLowerCase();if(seen.has(k))return false;seen.add(k);return true}).slice(0,25)}
// Typed or pasted topics (no Donxy): one per line, or separated by commas/semicolons.
function olFromText(t){const lines=String(t).split(/\n|;|•/).flatMap(l=>l.length>90&&l.includes(',')?l.split(','):[l]);return olClean(lines)}
function olSheet(c){const o=outline(c);
  sheet(`<b class="shtt">${esc(c)} · course outline</b>
  <p class="mute" style="font-size:13px;margin:-4px 0 12px">Lecturers don't teach the whole subject. Add your course outline and Learn will only find lessons for the topics on it${aiOK()?'':'. Type or paste the topics, one per line'}.</p>
  ${aiOK()?`<button class="card row in ttup" data-olup="${esc(c)}"><span class="slic">${ic('doc',20)}</span><span style="flex:1;text-align:left"><b style="font-size:15px">Upload the course outline</b><small class="mute" style="display:block;font-size:12.5px">Photo, screenshot, PDF, Word or PowerPoint. Donxy picks out the topics.</small></span><span class="pill sm">Upload</span></button>
  <b class="shh">Or type the topics</b>`:''}
  <textarea id="oltx" rows="7" placeholder="Arrays and strings&#10;Pointers&#10;Classes and objects" style="width:100%;font:inherit;font-size:15px;padding:12px 14px;border-radius:16px;border:1px solid var(--line);background:var(--surf);color:var(--ink)">${o?esc(o.t.join('\n')):''}</textarea>
  <button class="pill full" style="margin-top:10px" data-olsave="${esc(c)}">Save topics</button>
  ${o?`<button class="pill soft full" style="margin-top:8px" data-oldel="${esc(c)}">Remove outline</button>`:''}`)}
function olSet(c,t,src){if(!t.length){toast('No topics found. Type them in, one per line.');return}D.outlines=D.outlines||{};D.outlines[c]={t,at:Date.now(),src:src||'typed'};save();closeSheet();st.lxOpen=c;render();toast(t.length+' topics saved. Lessons now follow your outline');if(st.olList)setTimeout(olList,380)}
function olUpload(c){let inp=$('#olf');if(!inp){inp=document.createElement('input');inp.type='file';inp.id='olf';inp.hidden=true;document.body.appendChild(inp)}
  inp.accept=TT_ACCEPT;inp.value='';inp.onchange=()=>{const f=inp.files&&inp.files[0];if(f)olRead(c,f)};inp.click()}
async function olRead(c,f){
  if(!aiOK())return;
  if(!navigator.onLine){notify('You\'re offline','Connect to the internet to read the outline, or type the topics.');return}
  if(/\.xls$|\.doc$|\.ppt$/i.test(f.name)){notify('Old file type','Please save it as PDF (or .docx, .pptx) and upload again.');return}
  sheet(`<div style="text-align:center;padding:18px 6px"><div class="tdots ttspin"><i></i><i></i><i></i></div><b style="display:block;margin-top:12px;font-size:17px">Donxy is reading your outline…</b><p class="mute" style="font-size:13px">${esc(f.name||'Photo')}</p></div>`);
  try{const parts=[];let plain='';
    if(/^image\//.test(f.type)||/\.pdf$/i.test(f.name)||f.type==='application/pdf'){const g=await ttShrink(f);if(g.size>18e6)throw new Error('This file is too big. Try a photo or a PDF under 18 MB.');parts.push({inlineData:{data:await fileB64(g),mimeType:g.type||'application/pdf'}})}
    else{plain=/\.(txt|csv)$/i.test(f.name)?await f.text():(await officeText(f,f.name||'')).trim();if(plain.length<10)throw new Error('Donxy couldn\'t find any writing in this file. Try a photo or PDF of it.');parts.push({text:'COURSE OUTLINE ('+(f.name||'')+'):\n'+plain.replace(/[ \t]+/g,' ').slice(0,30000)})}
    parts.push({text:'Here is my course outline. List the topics as JSON.'});
    await dxSdk();let t=[],err=null;
    for(const n of SL_MODELS.filter(n=>!(DX_COOL[n]>Date.now()))){
      try{const gc={temperature:0,maxOutputTokens:2000,responseMimeType:'application/json'};
        const r=await DX.sdk.getGenerativeModel(DX.ai,{model:n,systemInstruction:olPrompt(c),generationConfig:gc},{timeout:40000}).generateContent(parts);
        t=olParse(r.response.text());if(t.length)break}catch(e){err=e;if(/quota|429|resource_exhausted/i.test(String(e.message)))DX_COOL[n]=Date.now()+jitter(60000)}}
    if(!t.length&&plain)t=olFromText(plain); // Donxy busy: fall back to the file's own lines
    if(!t.length)throw new Error(err?dxFriendly(err):'Donxy couldn\'t find any topics in this file. Try a clearer photo, or type them in.');
    olSet(c,t,'file')}
  catch(e){sheet(`<b style="font-size:17px">Couldn't read the outline</b><p class="mute" style="font-size:13px;margin:6px 0 14px">${esc(dxScrub(e.message)||'Something went wrong.')}</p><button class="pill full" data-olup="${esc(c)}">Try another file</button><button class="pill soft full" style="margin-top:8px" data-olopen="${esc(c)}">Type the topics instead</button>`)}}

/* Lessons from African lecturers first (Ghana most of all). A few Indian channels are fine, but never most of the list. */
const AFR_RX=/\b(ghana|ghanaian|knust|legon|ucc|uew|ashesi|gctu|upsa|uenr|uds|kstu|accra|kumasi|tamale|takoradi|cape coast|wassce|bece|waec|nacca|gtec|nigeria|nigerian|naija|lagos|unilag|abuja|jamb|kenya|kenyan|nairobi|uganda|makerere|tanzania|rwanda|zambia|zimbabwe|south africa|unisa|africa|african|kwame|kofi|kwabena|kwaku|kojo|kwesi|kweku|akosua|abena|adwoa|afia|efua|mensah|owusu|boateng|asante|osei|agyei|agyeman|appiah|ofori|addo|darko|amoah|acheampong|frimpong|opoku|sarpong|antwi|danquah|amponsah|asamoah|bonsu|nkrumah|quaye|tetteh|ansah|oluwa\w*|chukwu\w*|adebayo|emeka|ngozi|okafor|okonkwo|eze)\b/i;
const IND_RX=/(gate smashers|apna college|code ?with ?harry|jenny'?s lectures|abdul bari|5 minutes engineering|neso academy|easy engineering classes|education ?4u|sudhakar atchala|knowledge gate|unacademy|telusko|simplilearn|edureka|great learning|physics ?wallah|ekeeda|tutorialspoint|love babbar|striver|take u forward|chai aur code|hitesh|saurabh shukla|ravindrababu|last moment tuitions|studytonight|geeksforgeeks|kunal kushwaha|durgasoft|naresh i ?technologies|mysirg|hindi|हिंदी|[ऀ-ॿ]|telugu|tamil|\bindia\b|\bindian\b|\bupsc\b|\bjee\b|\bneet\b|gate exam|gate cse)/i;
function ytRank(items){const tag=v=>{const s=v.title+' '+v.ch+' '+(v.d||'');return AFR_RX.test(s)?0:IND_RX.test(s)?2:1};
  const afr=items.filter(v=>tag(v)===0),mid=items.filter(v=>tag(v)===1),ind=items.filter(v=>tag(v)===2);
  const out=afr.concat(mid);const room=Math.max(2,8-out.length); // Indian lessons only fill in, and at most 3
  return out.concat(ind.slice(0,Math.min(3,room))).map(({d,...v})=>v)}
// Course outlines list: in setup, on Plan and in Learn, so students find it fast. University only (SHS follows the GES syllabus).
function olRows(){return D.subs.map(c=>{const o=outline(c);return `<button class="olrow ${o?'on':''}" data-olopen="${esc(c)}"><span>${esc(c)}</span><em>${o?'✓ '+o.t.length+' topics':'Add'}</em></button>`}).join('')}
function olCard(where){if(isSHS()||!D.subs.length)return '';const n=D.subs.filter(c=>outline(c)).length,all=n===D.subs.length;if(where==='learn'&&all)return '';
  // One compact button (a student may have 25+ courses); the full list opens on its own page.
  return `<button class="card in olcard" data-act="ollist"><span class="slic">${ic('doc',20)}</span><span class="olc-t"><b>Course outlines${where==='setup'?' (optional)':''}</b><small>${n} of ${D.subs.length} added · Learn shows videos for your lecturer's topics</small></span><span class="pill sm">${all?'View':'Add'} ›</span></button>`}
function olList(){st.olList=true;sheet(`<b class="shtt">Course outlines</b><p class="mute" style="font-size:13px;margin:-4px 0 10px">Tap a course to add the outline your lecturer gave you. Learn then plays a video for each topic on it.</p><div class="olrows">${olRows()}</div>`)}

/* SHS: lessons follow the official GES (NaCCA) syllabus, kept on StudyFlow's site so updates reach students by themselves. */
let SHS_SYL=null;
async function shsSyl(){if(SHS_SYL)return SHS_SYL;try{SHS_SYL=await (await fetch('shs-syllabus.json',{cache:'no-cache'})).json();try{localStorage.setItem('sf-syl',JSON.stringify(SHS_SYL))}catch(e){}}catch(e){try{SHS_SYL=JSON.parse(localStorage.getItem('sf-syl')||'null')}catch(e2){}}return SHS_SYL}
function sylFor(c){const S=SHS_SYL&&SHS_SYL.subjects;if(!S)return null;const k=String(c).toLowerCase();
  for(const [n,v] of Object.entries(S))if(n.toLowerCase()===k||(v.aka||[]).some(a=>a.toLowerCase()===k))return v;return null}
const shsYear=()=>D.shsYear||1;
function sylTopics(c){const v=sylFor(c);return v?(v.y[String(shsYear())]||[]):null}
if(isSHS())shsSyl().then(()=>{if(st.tab==='learn')render()});

/* =====================================================================
   CONVERSATIONS: every chat is saved on the phone. Opening the app (or coming back after
   30 minutes away) starts a fresh conversation; old ones are in the History menu.
   ===================================================================== */
if(!Array.isArray(D.chats))D.chats=[];
/* Chats live in IndexedDB ('sf-chats'), loaded a moment after start. Older versions kept them inside the localStorage
   blob: those are moved over the first time. Saving never overwrites stored chats before they have loaded. */
function chsDb(){return CHS.db||(CHS.db=new Promise((ok,no)=>{try{const r=indexedDB.open('sf-chats',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');
  r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);r.onblocked=()=>no(new Error('blocked'))}catch(e){no(e)}}))}
function chsReq(mode,fn){return chsDb().then(db=>new Promise((ok,no)=>{const tx=db.transaction('kv',mode),q=fn(tx.objectStore('kv'));
  tx.oncomplete=()=>ok(q&&q.result);tx.onerror=tx.onabort=()=>no(tx.error||new Error('idb'))}))}
const chsBC=(()=>{try{return new BroadcastChannel('sf-chats')}catch(e){return null}})();
// Written at once whenever the chats changed (a cheap fingerprint), so closing the app right after a chat loses nothing.
const chatsSig=()=>{const f=D.chats[0];return D.chats.length+'|'+(f?f.id+':'+f.at+':'+(f.msgs||[]).length:'')};
function chatsSave(){if(!CHS.ready||!CHS.idb)return;const g=chatsSig();if(g===CHS.sig)return;CHS.sig=g;chatsWrite()}
function chatsWrite(retry){return chsReq('readwrite',s=>s.put(D.chats,'chats')).then(()=>{try{chsBC&&chsBC.postMessage('saved')}catch(e){}})
  .catch(e=>{ // full: drop the drawings from older chats (their text stays) and try once more
    if(!retry&&/quota/i.test(String(e&&(e.name||e.message)))){D.chats.slice(10).forEach(ch=>ch.msgs.forEach(m=>{delete m.svg}));return chatsWrite(true)}
    storageFull(e)})}
async function chatsLoad(){let v=null;try{v=await chsReq('readonly',s=>s.get('chats'));CHS.idb=true}catch(e){CHS.idb=false}
  const before=D.chats.length;   // chats from the old localStorage blob, or made before loading finished
  if(Array.isArray(v)&&v.length){const ids=new Set(D.chats.map(x=>x.id));D.chats=[...D.chats,...v.filter(x=>x&&!ids.has(x.id))].sort((x,y)=>(y.at||0)-(x.at||0)).slice(0,CHAT_MAX)}
  CHS.ready=true;CHS.sig=before?null:chatsSig();if(CHS.idb&&before)save()}   // moves old chats over and slims the localStorage blob
chatsLoad();
// Another copy of StudyFlow (a second tab) saved: take its data, so the two never overwrite each other.
if(chsBC)chsBC.onmessage=()=>{if(!CHS.ready||!CHS.idb||WIPING)return;chsReq('readonly',s=>s.get('chats')).then(v=>{if(Array.isArray(v)){D.chats=v;CHS.sig=chatsSig()}}).catch(()=>{})};
addEventListener('storage',e=>{if(e.key!==KEY||WIPING||!e.newValue)return;let n;try{n=JSON.parse(e.newValue)}catch(x){return}
  const ch=D.chats;D=Object.assign(FRESH(),n);D.chats=Array.isArray(n.chats)&&!(CHS.ready&&CHS.idb)?n.chats:ch;
  if(st.stage==='app'&&!st.focus&&!st.typing&&!$('#sheet').classList.contains('show')){const y=view.scrollTop;render();view.scrollTop=y}});
const CHAT_MAX=40,CHAT_MSGS=80;
function chatStore(){
  const msgs=st.chat.filter(m=>!m.pending||m[0]==='me').slice(-CHAT_MSGS).map(m=>{const o={w:m[0],t:m[1]};if(m.sys)o.sys=1;if(m.q)o.q=m.q;if(m.att)o.att={name:m.att.name||'Photo'};if(m.pic&&m.pic!=='none')o.pic=m.pic;if(m.svg)o.svg=m.svg;if(m.imgKey)o.imgKey=m.imgKey;if(m.imgDesc)o.imgDesc=m.imgDesc;if(m.imgBy)o.imgBy=m.imgBy;if(m.imgLine)o.imgLine=m.imgLine;if(m.body)o.body=m.body;if(m.gsrc)o.gsrc=m.gsrc;if(m.dev)o.dev=1;if(m.gsug)o.gsug=m.gsug;if(m.found)o.found=m.found,o.fk=m.fk||0;return o});
  if(!msgs.some(m=>m.w==='me'))return;
  if(!st.chatId)st.chatId='c'+Date.now().toString(36);
  const first=msgs.find(m=>m.w==='me').t.replace(/^(Explain this directly[^:]*|Give me a 3-question[^:]*|Make 6 short flashcards[^:]*|Summarise this[^:]*|Write this as a complete[^:]*):\s*/i,'');
  const entry={id:st.chatId,at:Date.now(),title:first.slice(0,70),msgs};
  D.chats=[entry,...D.chats.filter(c=>c.id!==st.chatId)].slice(0,CHAT_MAX);save()}
function chatNew(){if(st.typing)return;chatStore();st.chat=[];st.chatId=null;st.dmode=null;closeSheet();render();view.scrollTop=0}
function chatOpen(id){const c=D.chats.find(x=>x.id===id);if(!c||st.typing)return;chatStore();
  st.chat=c.msgs.map(m=>{const a=[m.w,m.t];if(m.sys)a.sys=1;if(m.q)a.q=m.q;if(m.att)a.att={name:m.att.name};if(m.pic)a.pic=m.pic;if(m.svg)a.svg=m.svg;if(m.imgKey)a.imgKey=m.imgKey;if(m.imgDesc)a.imgDesc=m.imgDesc;if(m.imgBy)a.imgBy=m.imgBy;if(m.imgLine)a.imgLine=m.imgLine;if(m.body)a.body=m.body;if(m.gsrc)a.gsrc=m.gsrc;if(m.dev)a.dev=1;if(m.gsug)a.gsug=m.gsug;if(m.found)a.found=m.found,a.fk=m.fk||0;return a});
  st.chatId=c.id;closeSheet();render();scrollChat()}
const chatWhen=t=>{const d=new Date(t),n=new Date();const days=Math.floor((new Date(n.toDateString())-new Date(d.toDateString()))/864e5);
  return days===0?'Today, '+t12(d.getHours()*60+d.getMinutes()):days===1?'Yesterday':days<7?DAYL[(d.getDay()+6)%7]:d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
function chatHistory(){
  sheet(`<div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:19px">Conversations</b><button class="pill sm" data-act="chatnew">${ic('plus',15)} New chat</button></div>
  <p class="mute" style="font-size:12.5px;margin:4px 0 12px">Saved on this phone. A new conversation starts each time you open StudyFlow.</p>
  ${D.chats.length?`<div style="max-height:58vh;overflow:auto;display:flex;flex-direction:column;gap:8px">${D.chats.map(c=>`<div class="card row" style="padding:10px 12px;gap:10px;${c.id===st.chatId?'border:1.5px solid var(--violet,#7C5CFF)':''}">
    <button style="flex:1;min-width:0;text-align:left;display:flex;flex-direction:column" data-chatopen="${c.id}"><b style="font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(c.title)}</b><small class="mute">${chatWhen(c.at)} · ${c.msgs.length} messages${c.id===st.chatId?' · open now':''}</small></button>
    <button class="ibtn" data-chatdel="${c.id}" aria-label="Delete this conversation">✕</button></div>`).join('')}</div>`
  :`<div class="card" style="padding:16px"><b>No saved conversations yet</b><div class="mute" style="font-size:13px">Your chats with Donxy will appear here.</div></div>`}`)}
function chatClick(d){
  if(d.chatopen){chatOpen(d.chatopen);return true}
  if(d.chatdel){D.chats=D.chats.filter(c=>c.id!==d.chatdel);if(st.chatId===d.chatdel)st.chatId=null;save();chatHistory();return true}
  if(d.imgnext!=null){const m=st.chat[+d.imgnext];if(m&&m.found){m.fk=(m.fk+2)%m.found.length;const y=view.scrollTop;render();view.scrollTop=y;chatStore()}return true}
  if(d.imgmake!=null||d.imgagain!=null){const i=+(d.imgmake??d.imgagain),m=st.chat[i];if(m&&m.imgLine)dxImage(i,m.imgLine,m.q,'make');return true}
  if(d.imgfind!=null){const i=+d.imgfind,m=st.chat[i];if(m&&m.imgLine)dxImage(i,m.imgLine,m.q,'find');return true}
  if(d.imgsave!=null){const m=st.chat[+d.imgsave];if(m)saveImg(m);return true}
  if(d.docx!=null){const m=st.chat[+d.docx];if(m)saveDocx(m[1],m.q);return true}
  if(d.pdf!=null){const m=st.chat[+d.pdf];if(m)savePdf(m[1],m.q);return true}
  switch(d.act){case 'chathist':chatHistory();return true;case 'chatnew':chatNew();return true}
  return false}
// Coming back after 30 minutes away starts a fresh conversation (the old one is kept in History).
let chatHiddenAt=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden){chatHiddenAt=Date.now();chatStore()}
  else if(chatHiddenAt&&Date.now()-chatHiddenAt>30*6e4&&st.chat.length&&!st.typing){chatStore();st.chat=[];st.chatId=null;if(st.tab==='donxy')render()}});

/* =====================================================================
   MATHS: LaTeX and plain maths become neat symbols, raised powers,
   lowered subscripts and stacked fractions.
   ===================================================================== */
const GREEK={alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',theta:'θ',lambda:'λ',mu:'μ',pi:'π',rho:'ρ',sigma:'σ',tau:'τ',phi:'φ',omega:'ω',Delta:'Δ',Sigma:'Σ',Omega:'Ω',Pi:'Π',Theta:'Θ',Phi:'Φ'};
const TEXSYM={times:'×',div:'÷',cdot:'·',pm:'±',mp:'∓',leq:'≤',le:'≤',geq:'≥',ge:'≥',neq:'≠',ne:'≠',approx:'≈',equiv:'≡',infty:'∞',to:'→',rightarrow:'→',Rightarrow:'⇒',leftarrow:'←',iff:'⇔',implies:'⇒',int:'∫',sum:'Σ',prod:'Π',partial:'∂',nabla:'∇',degree:'°',circ:'°',in:'∈',subset:'⊂',cup:'∪',cap:'∩',angle:'∠',therefore:'∴',sqrt:'√'};
function texify(t){ // LaTeX (which models often send anyway) → the plain notation below
  if(!/[\\$]/.test(t))return t;
  t=t.replace(/\$\$([\s\S]+?)\$\$/g,'$1').replace(/\\\[([\s\S]+?)\\\]/g,'$1').replace(/\\\(([\s\S]+?)\\\)/g,'$1').replace(/(^|[^\\\w])\$([^$\n]{1,200})\$/g,'$1$2');
  // innermost first: powers and subscripts, then roots, then fractions (repeated for nesting)
  for(let i=0;i<5;i++)t=t.replace(/\^\{([^{}]*)\}/g,'^($1)').replace(/_\{([^{}]*)\}/g,'_($1)')
    .replace(/\\sqrt\s*\[([^\]]+)\]\s*\{([^{}]*)\}/g,'$1√($2)').replace(/\\sqrt\s*\{([^{}]*)\}/g,'sqrt($1)')
    .replace(/\\(?:text|mathrm|mathbf|operatorname)\s*\{([^{}]*)\}/g,'$1')
    .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,'($1)/($2)');
  t=t
   .replace(/\\(?:text|mathrm|mathbf|operatorname)\s*\{([^{}]*)\}/g,'$1').replace(/\\left|\\right/g,'').replace(/\\[,;:!]|\\quad|\\qquad/g,' ')
   .replace(/\^\s*\{\\circ\}|\^\\circ/g,'°').replace(/\\([A-Za-z]+)/g,(m,w)=>GREEK[w]||TEXSYM[w]||w)
   .replace(/\^\{([^{}]*)\}/g,'^($1)').replace(/_\{([^{}]*)\}/g,'_($1)').replace(/\\\\/g,'\n');
  return t}
// Markers survive HTML escaping and become tags afterwards (web) or plain Unicode (Word documents).
const MK={so:'',sc:'',bo:'',bc:'',fo:'',fm:'',fc:''};
const SUPC={0:'⁰',1:'¹',2:'²',3:'³',4:'⁴',5:'⁵',6:'⁶',7:'⁷',8:'⁸',9:'⁹','+':'⁺','-':'⁻','=':'⁼','(':'⁽',')':'⁾',n:'ⁿ',i:'ⁱ',x:'ˣ',y:'ʸ',a:'ᵃ',b:'ᵇ',c:'ᶜ',k:'ᵏ',m:'ᵐ',t:'ᵗ'};
const SUBC={0:'₀',1:'₁',2:'₂',3:'₃',4:'₄',5:'₅',6:'₆',7:'₇',8:'₈',9:'₉','+':'₊','-':'₋','=':'₌','(':'₍',')':'₎',a:'ₐ',e:'ₑ',o:'ₒ',x:'ₓ',i:'ᵢ',j:'ⱼ',n:'ₙ',k:'ₖ',m:'ₘ',t:'ₜ'};
const uni=(s,map)=>[...s].every(c=>map[c])?[...s].map(c=>map[c]).join(''):null;
const isMathLine=l=>{const s=l.replace(/\*\*|^\s*(\d+[.)]|[-*•])\s+/g,'');
  return /[=≈≤≥<>]/.test(s)&&/[0-9a-zA-Z]/.test(s)&&(s.match(/[A-Za-z]{4,}/g)||[]).join('').length<s.length*0.45};
function mathify(l,math){
  l=l.replace(/sqrt\s*\(/gi,'√(').replace(/<=/g,'≤').replace(/>=/g,'≥').replace(/!=/g,'≠').replace(/\+-|\+\/-/g,'±').replace(/->/g,'→').replace(/=>/g,'⇒').replace(/~=/g,'≈')
   .replace(/(\d)\s*\*\s*(?=[\d(a-zA-Z])/g,'$1 × ').replace(/\binfinity\b/gi,'∞').replace(/(\d)\s?deg(rees)?\b/g,'$1°');
  if(math)l=l.replace(/(?<![A-Za-z])(pi|theta|alpha|beta|lambda|sigma|omega|delta|mu|phi)(?![A-Za-z])/g,(m,w)=>GREEK[w]);
  // powers: x^2, x^(n-1), e^(-x)
  l=l.replace(/\^\(([^()]{1,24})\)/g,(m,g)=>MK.so+g+MK.sc).replace(/\^(-?[0-9a-zA-Z]{1,4})/g,(m,g)=>MK.so+g+MK.sc);
  // subscripts: x_1, a_(n+1), H_2O
  l=l.replace(/_\(([^()]{1,16})\)/g,(m,g)=>MK.bo+g+MK.bc).replace(/([A-Za-z\)])_([0-9]{1,3})/g,(m,a,g)=>a+MK.bo+g+MK.bc).replace(/([A-Za-z\)])_([a-z]{1,2})(?![A-Za-z0-9])/g,(m,a,g)=>a+MK.bo+g+MK.bc);
  // fractions: (a+b)/(c), 3/4, 2x/5, x/y — not dates like 12/05/2026
  l=l.replace(/\(((?:[^()\n]|\([^()\n]*\)){1,60})\)\/\(((?:[^()\n]|\([^()\n]*\)){1,60})\)/g,(m,a,b)=>MK.fo+a+MK.fm+b+MK.fc);
  if(math)l=l.replace(/(?<![\w/.])(-?\d+[a-z]?|[a-zA-Z])\/(\d+[a-z]?|[a-zA-Z]|\([^()]{1,30}\))(?![\w/])/g,(m,a,b)=>MK.fo+a+MK.fm+b.replace(/^\((.*)\)$/,'$1')+MK.fc);
  else l=l.replace(/(?<![\d/.])(\d{1,3})\/(\d{1,3})(?![\d/])/g,(m,a,b)=>MK.fo+a+MK.fm+b+MK.fc);
  return l}
const mkHtml=h=>h.replace(//g,'<sup>').replace(//g,'</sup>').replace(//g,'<sub>').replace(//g,'</sub>')
  .replace(//g,'<span class="fr"><span>').replace(//g,'</span><span>').replace(//g,'</span></span>');
const mkText=s=>s.replace(/([^]*)/g,(m,g)=>uni(g,SUPC)||'^('+g+')').replace(/([^]*)/g,(m,g)=>uni(g,SUBC)||'_('+g+')')
  .replace(/([^]*)([^]*)/g,(m,a,b)=>(a.length>2?'('+a+')':a)+'/'+(b.length>2?'('+b+')':b));

/* =====================================================================
   WORD DOCUMENTS: any answer can be saved as a .docx file (opens in Word,
   Google Docs and WPS), built on the phone with no upload.
   ===================================================================== */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
function zipStore(files){ // [{name, data:Uint8Array}] → Uint8Array (stored, no compression)
  const enc=new TextEncoder(),parts=[],cen=[];let off=0;
  for(const f of files){const nm=enc.encode(f.name),c=crc32(f.data),h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(8,0,true);h.setUint32(14,c,true);h.setUint32(18,f.data.length,true);h.setUint32(22,f.data.length,true);h.setUint16(26,nm.length,true);
    parts.push(new Uint8Array(h.buffer),nm,f.data);
    const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint32(16,c,true);e.setUint32(20,f.data.length,true);e.setUint32(24,f.data.length,true);e.setUint16(28,nm.length,true);e.setUint32(42,off,true);
    cen.push(new Uint8Array(e.buffer),nm);off+=30+nm.length+f.data.length}
  const cs=cen.reduce((a,b)=>a+b.length,0),end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,cs,true);end.setUint32(16,off,true);
  const all=[...parts,...cen,new Uint8Array(end.buffer)],out=new Uint8Array(all.reduce((a,b)=>a+b.length,0));let p=0;for(const a of all){out.set(a,p);p+=a.length}return out}
const xmlEsc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'');
function docxRuns(text){ // **bold** and *italic* → Word runs
  return text.split(/(\*\*[^*]+\*\*|(?<![*\w])\*[^*\n]+\*(?!\*))/g).filter(Boolean).map(s=>{
    const b=/^\*\*.*\*\*$/.test(s),it=!b&&/^\*.*\*$/.test(s),v=b?s.slice(2,-2):it?s.slice(1,-1):s;
    return `<w:r>${b||it?`<w:rPr>${b?'<w:b/>':''}${it?'<w:i/>':''}</w:rPr>`:''}<w:t xml:space="preserve">${xmlEsc(v)}</w:t></w:r>`}).join('')}
function mdToDocx(md){
  const lines=texify(md).split('\n').filter(l=>!l.trim().startsWith(PIC));let body='';
  const para=(txt,style,ind)=>`<w:p>${style||ind?`<w:pPr>${style?`<w:pStyle w:val="${style}"/>`:''}${ind?'<w:ind w:left="420" w:hanging="300"/>':''}</w:pPr>`:''}${docxRuns(mkText(mathify(txt,isMathLine(txt))))}</w:p>`;
  for(const raw of lines){let m;const l=raw.trimEnd();if(!l.trim())continue;
    if((m=l.match(/^\s*#\s+(.*)/)))body+=para(m[1],'Title');
    else if((m=l.match(/^\s*##\s+(.*)/)))body+=para(m[1],'Heading1');
    else if((m=l.match(/^\s*#{3,4}\s+(.*)/)))body+=para(m[1],'Heading2');
    else if((m=l.match(/^\s*[-*•]\s+(.*)/)))body+=para('•\t'+m[1],null,true);
    else if((m=l.match(/^\s*(\d+)[.)]\s+(.*)/)))body+=para(m[1]+'.\t'+m[2],null,true);
    else body+=para(l.trim())}
  const W='xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  const doc=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${W}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1300" w:right="1300" w:bottom="1300" w:left="1300" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const sty=(id,name,sz,color,extra='')=>`<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:spacing w:before="${id==='Title'?0:240}" w:after="120"/>${extra}</w:pPr><w:rPr><w:b/><w:color w:val="${color}"/><w:sz w:val="${sz}"/></w:rPr></w:style>`;
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri" w:eastAsia="Calibri"/><w:sz w:val="23"/><w:lang w:val="en-GB"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${sty('Title','Title',40,'2A1E6B')}${sty('Heading1','heading 1',30,'4B33C9','<w:outlineLvl w:val="0"/>')}${sty('Heading2','heading 2',25,'2A1E6B','<w:outlineLvl w:val="1"/>')}</w:styles>`;
  const enc=new TextEncoder();
  return zipStore([
    {name:'[Content_Types].xml',data:enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>')},
    {name:'_rels/.rels',data:enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>')},
    {name:'word/_rels/document.xml.rels',data:enc.encode('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>')},
    {name:'word/document.xml',data:enc.encode(doc)},{name:'word/styles.xml',data:enc.encode(styles)}])}
// Dates in file names, e.g. "6 Dec 2026", so students can tell their files apart at a glance.
const fileDate=(t)=>new Date(t||Date.now()).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const safeName=s=>String(s).replace(/[\\/:*?"<>|#]+/g,'').replace(/\s+/g,' ').trim();
const docTitle=(md,q)=>{const h=(md.split('\n').find(l=>/^\s*#\s+/.test(l))||'').replace(/^\s*#\s+/,'').replace(/\*/g,'').trim();
  return (h||(q||'Donxy answer').replace(/^[^:]{0,80}:\s*/,'')).replace(/[\\/:*?"<>|]+/g,'').slice(0,60).trim()||'Donxy document'};
async function saveDocx(md,q,fname){
  const name=(fname||docTitle(md,q)+' - '+fileDate())+'.docx';
  const file=new File([mdToDocx(md)],name,{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
  toast('Saved '+name)}
const looksLikeDoc=t=>t&&(t.length>450||/^\s*#\s+/m.test(t));
/* PDF: the same document as a PDF file (jsPDF 4.2.1, kept on our own site and loaded only when a student taps PDF). */
let JSPDF=null;
function loadJsPdf(){return JSPDF||(JSPDF=new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='vendor/jspdf.umd.min.js?v=4.2.1';
  sc.onload=()=>window.jspdf?ok(window.jspdf.jsPDF):no(new Error('no jsPDF'));sc.onerror=()=>{JSPDF=null;no(new Error('offline'))};document.head.appendChild(sc)}))}
// PDF's built-in fonts cover Western characters only, so maths symbols are written in plain form.
const PDFMAP={'−':'-','×':'x','÷':'/','≤':'<=','≥':'>=','≠':'!=','≈':'~','→':'->','⟹':'=>','⇒':'=>','∞':'infinity','π':'pi','θ':'theta','α':'alpha','β':'beta','γ':'gamma','δ':'delta','Δ':'Delta','λ':'lambda','μ':'mu','σ':'sigma','Σ':'Sum','Ω':'Ohm','ω':'omega','√':'sqrt','∫':'integral ','∂':'d','·':'.','•':'-','“':'"','”':'"','‘':"'",'’':"'",'–':'-','—':'-','…':'...','✓':'(check)','₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','⁰':'^0','¹':'^1','⁴':'^4','⁵':'^5','⁶':'^6','⁷':'^7','⁸':'^8','⁹':'^9','ⁿ':'^n','⁺':'^+','⁻':'^-'};
const pdfText=t=>String(t).replace(/./gu,c=>PDFMAP[c]??(c.charCodeAt(0)<256?c:(c.normalize('NFKD').replace(/[^\x20-\xff]/g,''))));
async function mdToPdf(md){
  const PDF=await loadJsPdf(),pdf=new PDF({unit:'pt',format:'a4'}),W=595,H=842,M=56,TW=W-2*M;let y=M;
  const put=(txt,size,bold,ind=0,gapBefore=0,color=[28,21,48])=>{y+=gapBefore;pdf.setFont('helvetica',bold?'bold':'normal');pdf.setFontSize(size);pdf.setTextColor(...color);
    for(const ln of pdf.splitTextToSize(pdfText(txt),TW-ind)){if(y+size>H-M){pdf.addPage();y=M}pdf.text(ln,M+ind,y+size);y+=size*1.4}};
  for(const raw of texify(md).split('\n')){const line=mkText(mathify(raw,isMathLine(raw))).replace(/\*\*(.+?)\*\*/g,'$1').replace(/`/g,'');let m;
    if(!line.trim()){y+=6;continue}
    if((m=line.match(/^\s*#\s+(.*)/)))put(m[1],20,true,0,4,[91,63,209]);
    else if((m=line.match(/^\s*#{2,4}\s+(.*)/)))put(m[1],14,true,0,8);
    else if((m=line.match(/^\s*[-*•]\s+(.*)/)))put('-  '+m[1],11,false,12);
    else if((m=line.match(/^\s*(\d+)[.)]\s+(.*)/)))put(m[1]+'.  '+m[2],11,false,12);
    else if((m=line.match(/^\s*(Final answer|Answer)\s*:?\s*(.*)/i)))put('Answer: '+m[2],11.5,true,0,4,[91,63,209]);
    else put(line,11,false)}
  const n=pdf.getNumberOfPages();for(let k=1;k<=n;k++){pdf.setPage(k);pdf.setFont('helvetica','normal');pdf.setFontSize(8.5);pdf.setTextColor(120,115,140);pdf.text('Made with Donxy in StudyFlow',M,H-28);pdf.text(k+' / '+n,W-M,H-28,{align:'right'})}
  return pdf.output('blob')}
async function savePdf(md,q,fname){
  let blob;try{blob=await mdToPdf(md)}catch(e){toast('Couldn\'t make the PDF. Check your connection and try again.');return}
  const name=(fname||docTitle(md,q)+' - '+fileDate())+'.pdf',file=new File([blob],name,{type:'application/pdf'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Saved '+name)}

/* =====================================================================
   IMAGES: when a student asks for a picture, Donxy replies with a line
   "IMAGE: <description>". The app then asks Gemini's image model. That model
   needs billing turned on; on the free plan Donxy draws a clear, labelled
   diagram itself (SVG, shown as a picture, never run as code).
   ===================================================================== */
const IMG_MODELS=['gemini-3.1-flash-lite-image','gemini-3.1-flash-image'];
const IMG_LINE='IMAGE:';
/** Keeps only a safe drawing: an allowlist of SVG elements, no event handlers, no outside links, no scripts or styles
    that load anything. Done on a parsed document (not with regular expressions, which can be tricked). */
const SVG_OK=new Set('svg g defs title desc path rect circle ellipse line polyline polygon text tspan textpath lineargradient radialgradient stop clippath mask pattern marker symbol use filter fegaussianblur feoffset feblend feflood fecomposite femerge femergenode fedropshadow fecolormatrix femorphology style'.split(' '));
function cleanSvg(t){const m=String(t||'').match(/<svg[\s\S]*<\/svg>/i);if(!m||m[0].length>400000)return null;
  let d;try{d=new DOMParser().parseFromString(m[0].replace(/<!DOCTYPE[^>]*>/gi,''),'image/svg+xml')}catch(e){return null}
  const root=d.documentElement;if(!root||d.querySelector('parsererror')||root.localName.toLowerCase()!=='svg')return null;
  const NS='http://www.w3.org/2000/svg';
  const fix=el=>{for(const at of [...el.attributes]){const n=at.localName.toLowerCase(),v=at.value;
      if(n.startsWith('on')||n==='base'||((n==='href'||n==='src')&&!/^\s*#/.test(v))||/^\s*(javascript|vbscript|data):/i.test(v)||
        (n==='style'&&/url\s*\(\s*['"]?\s*(?!#)|@import|expression\s*\(|javascript:/i.test(v)))el.removeAttributeNode(at)}
    if(el.localName.toLowerCase()==='style')el.textContent=el.textContent.replace(/@import[^;]*;?/gi,'').replace(/url\s*\(\s*['"]?\s*(?!#)[^)]*\)/gi,'none')};
  const walk=el=>{for(const ch of [...el.children]){if(ch.namespaceURI!==NS||!SVG_OK.has(ch.localName.toLowerCase())){ch.remove();continue}fix(ch);walk(ch)}};
  fix(root);walk(root);
  const s=new XMLSerializer().serializeToString(root);return s.length<200000?s:null}
const svgSrc=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
/* ---------- Pictures: real ones from trusted sites, or made by Donxy ----------
   Donxy writes "IMAGE: kind | what to show | search words".
   photo   → an accurate real picture from Wikipedia, Wikidata, Wikimedia Commons or NASA (with credit), checked by Donxy; drawn if none passes
   diagram → a trusted diagram from Wikimedia Commons first, otherwise Donxy draws one
   art     → made by Donxy (Gemini's image model with billing on, otherwise a drawn illustration); real pictures if that fails */
const SPACE_RE=/\b(planet|galaxy|nebula|stars?|moon|mars|jupiter|saturn|venus|mercury|neptune|uranus|pluto|comet|asteroid|astronaut|rocket|space|orbit|solar system|eclipse|telescope|iss|hubble|black hole|milky way)\b/i;
function imgParse(line,q){
  const p=String(line||'').split('|').map(x=>x.trim()).filter(Boolean);let kind='auto',desc,search;
  if(p.length>=2&&/^(photo|real|picture|diagram|art|drawing|illustration|design)$/i.test(p[0])){kind=p[0].toLowerCase();desc=p[1];search=p[2]||p[1]}
  else{desc=p.join(' ');search=desc}
  desc=desc||q||'a picture';search=(search||desc).replace(/[^\p{L}\p{N} '\-]/gu,' ').replace(/\s+/g,' ').trim().slice(0,80);
  kind={real:'photo',picture:'photo',drawing:'art',illustration:'art',design:'art'}[kind]||kind;
  if(kind==='auto')kind=/\b(poster|logo|cartoon|flyer|design|banner|card|invitation|imagine|fantasy|character|mascot|anime|painting|sticker)\b/i.test(desc)?'art'
    :/\b(diagram|labell?ed|cycle|process|flow ?chart|structure|cross[- ]section|parts of|graph|chart|circuit)\b/i.test(desc)?'diagram':'photo';
  return {kind,desc,search}}
const stripTags=x=>String(x||'').replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&[a-z]+;/g,' ').replace(/\s+/g,' ').trim();
async function jget(u,ms=10000){const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);try{const r=await fetch(u,{signal:c.signal});if(!r.ok)throw new Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}}
const enc=encodeURIComponent;
/* Real pictures, accuracy first. Only well-known sources: Wikipedia articles, Wikidata, Wikimedia Commons
   (its reviewed Quality/Featured pictures first) and NASA. Every candidate is scored for relevance, then Donxy
   looks at the best few and keeps only pictures that clearly show what was asked for. */
const WP='https://en.wikipedia.org',CM='https://commons.wikimedia.org/w/api.php?format=json&origin=*&action=query';
const PIC_STOP=new Set('the a an of and or in on at to for with from by its is are was were this that these those picture photo image diagram show me labelled labeled real'.split(' '));
const picTokens=q=>[...new Set(String(q).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g,'').split(/[^a-z0-9]+/).filter(w=>w.length>2&&!PIC_STOP.has(w)))];
const PIC_JUNK=/\b(logo|icon|flag|coat of arms|seal|emblem|signature|stub|blank|locator|location map|wordmark|pictogram|button|banner|screenshot|collage|montage)\b/i;
const fileOf=u=>{const m=String(u||'').match(/\/(?:commons|en)\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/?#]+)/);return m?'File:'+decodeURIComponent(m[1]).replace(/_/g,' '):null};
/** Files from the best-matching Wikipedia articles: the lead picture, the Wikidata picture and the article's own pictures. */
async function wpFiles(qs){
  const out=[];let n=0;
  for(const q of qs){if(n)break;
  const s=await jget(WP+'/w/api.php?format=json&origin=*&action=query&list=search&srlimit=3&srsearch='+enc(q)).catch(()=>null);
  for(const r of (s&&s.query&&s.query.search)||[]){if(n>=2)break;
    const sm=await jget(WP+'/api/rest_v1/page/summary/'+enc(r.title.replace(/ /g,'_'))).catch(()=>null);if(!sm||sm.type==='disambiguation')continue;n++;
    const top=n===1,lead=fileOf(sm.originalimage&&sm.originalimage.source);
    if(lead)out.push({file:lead,trust:top?6:4,why:sm.title,page:'https://en.m.wikipedia.org/wiki/'+enc(sm.title.replace(/ /g,'_'))});
    if(top&&sm.wikibase_item){const c=await jget('https://www.wikidata.org/w/api.php?format=json&origin=*&action=wbgetclaims&property=P18&entity='+sm.wikibase_item).catch(()=>null);
      const f=c&&c.claims&&c.claims.P18&&c.claims.P18[0]&&c.claims.P18[0].mainsnak.datavalue&&c.claims.P18[0].mainsnak.datavalue.value;if(f)out.push({file:'File:'+f,trust:6,why:sm.title})}
    const ml=await jget(WP+'/api/rest_v1/page/media-list/'+enc(r.title.replace(/ /g,'_'))).catch(()=>null);
    ((ml&&ml.items)||[]).filter(x=>x.type==='image'&&x.title).slice(0,12).forEach((x,k)=>out.push({file:x.title.replace(/_/g,' '),trust:(top?4:3)+(k<3?1:0),why:sm.title+' '+((x.caption&&x.caption.text)||'')}))}}
  return out}
/** Wikidata knows over 100 million things worldwide in every language: its matching items' official pictures. */
async function wdFiles(q){
  const s=await jget('https://www.wikidata.org/w/api.php?format=json&origin=*&action=wbsearchentities&language=en&uselang=en&type=item&limit=4&search='+enc(q));
  const ids=((s&&s.search)||[]).map(x=>x.id).slice(0,4);if(!ids.length)return [];
  const e=await jget('https://www.wikidata.org/w/api.php?format=json&origin=*&action=wbgetentities&props=claims|labels|descriptions&languages=en&ids='+ids.join('|'));
  const out=[];ids.forEach((id,k)=>{const it=e.entities&&e.entities[id];if(!it)return;
    const lab=((it.labels&&it.labels.en&&it.labels.en.value)||'')+' '+((it.descriptions&&it.descriptions.en&&it.descriptions.en.value)||'');
    for(const prop of ['P18','P5555','P1442']){const c=it.claims&&it.claims[prop]&&it.claims[prop][0];const f=c&&c.mainsnak&&c.mainsnak.datavalue&&c.mainsnak.datavalue.value;
      if(typeof f==='string')out.push({file:'File:'+f,trust:(k===0?5:3)+(prop==='P18'?0:-1),why:lab})}});
  return out}
async function cmSearch(q,extra,trust){
  const j=await jget(CM+'&list=search&srnamespace=6&srlimit=12&srsearch='+enc(q+(extra?' '+extra:'')));
  return ((j.query&&j.query.search)||[]).map(r=>({file:r.title,trust,why:stripTags(r.snippet)}))}
/** Licence, author, size and picture links for Commons files (files that aren't on Commons, i.e. not freely licensed, drop out). */
async function cmInfo(files){
  const out={};for(let i=0;i<files.length;i+=45){
    const j=await jget(CM+'&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=900&iiextmetadatafilter=Artist|LicenseShortName|ObjectName|ImageDescription&titles='+enc(files.slice(i,i+45).join('|')));
    for(const p of Object.values((j.query&&j.query.pages)||{})){const ii=p.imageinfo&&p.imageinfo[0];if(!ii||p.missing!=null)continue;const md=ii.extmetadata||{},v=k=>stripTags(md[k]&&md[k].value);
      out[p.title]={src:ii.thumburl||ii.url,check:(ii.thumburl||ii.url).replace(/\/\d+px-/,'/330px-'),w:ii.width,h:ii.height,mime:ii.mime,
        title:v('ObjectName')||p.title.replace(/^File:|\.\w+$/g,''),about:v('ImageDescription').slice(0,300),by:v('Artist').slice(0,60),lic:v('LicenseShortName'),page:ii.descriptionurl,site:'Wikimedia Commons'}}}
  return out}
/* Unsplash and Pexels: polished, free-to-use photos for variety (food, people, scenery, everyday things).
   Their keys stay secret in StudyFlow's own photo proxy (photo-proxy/ in the project). Empty = not set up yet. */
const PHOTO_PROXY='';
async function srcStock(q){
  if(!PHOTO_PROXY)return [];
  const j=await jget(PHOTO_PROXY+'/search?n=8&q='+enc(q),8000);
  return ((j&&j.results)||[]).map(r=>({src:r.src,check:r.check,title:r.title,about:r.title,by:r.by,byUrl:r.byUrl,lic:r.lic,page:r.page,site:r.site,siteUrl:r.siteUrl,
    uid:r.site==='Unsplash'?r.id:'',w:r.w,h:r.h,mime:'image/jpeg',trust:3}))}
/* Pictures from across the web (official websites, universities, government, news), through Brave Search's image
   index and StudyFlow's photo service (which keeps the key secret). Trusted and official sites rank higher; social
   media, watermarked stock sites and low-confidence results rank lower or are dropped. Donxy checks every one. */
const WEB_TRUST=/(\.gov(\.[a-z]{2})?|\.edu(\.[a-z]{2})?|\.ac\.[a-z]{2}|\.mil|\.int)$|(^|\.)(un\.org|who\.int|unesco\.org|worldbank\.org|britannica\.com|nationalgeographic\.com|smithsonianmag\.com|si\.edu|bbc\.co\.uk|bbc\.com|reuters\.com|apnews\.com|aljazeera\.com|graphic\.com\.gh|myjoyonline\.com|citinewsroom\.com|gna\.org\.gh|ghanaweb\.com|nasa\.gov|noaa\.gov|nih\.gov|cdc\.gov|mayoclinic\.org|clevelandclinic\.org|khanacademy\.org|wikipedia\.org|wikimedia\.org|nature\.com|sciencedirect\.com)$/i;
const WEB_BAD=/(^|\.)(pinterest\.[a-z.]+|pinimg\.com|facebook\.com|fbcdn\.net|instagram\.com|tiktok\.com|x\.com|twitter\.com|reddit\.com|redd\.it|quora\.com|shutterstock\.com|alamy\.com|dreamstime\.com|istockphoto\.com|gettyimages\.[a-z.]+|123rf\.com|depositphotos\.com|vecteezy\.com|freepik\.com|aliexpress\.com|amazon\.[a-z.]+|ebay\.[a-z.]+|etsy\.com|jumia\.[a-z.]+)$/i;
async function srcWeb(q){
  if(!PHOTO_PROXY)return [];
  const j=await jget(PHOTO_PROXY+'/web-images?q='+enc(q),9000);
  return ((j&&j.results)||[]).filter(r=>r.src&&r.site&&!WEB_BAD.test(r.site)&&r.conf!=='low').map(r=>{
    const site=String(r.site).replace(/^www\./,''),official=WEB_TRUST.test(site);
    return {src:r.src,check:PHOTO_PROXY+'/thumb?u='+enc(r.src),title:r.title||q,about:r.title||'',by:'',lic:'',page:r.page,site,w:r.w,h:r.h,mime:'image/jpeg',web:1,
      trust:(r.conf==='high'?3:2)+(official?2:0)}})}
async function srcNasa(q){
  const j=await jget('https://images-api.nasa.gov/search?media_type=image&q='+enc(q));
  return ((j.collection&&j.collection.items)||[]).slice(0,6).map(it=>{const d=it.data&&it.data[0],l=it.links&&it.links[0];if(!d||!l)return null;
    return {src:l.href.replace('~thumb.','~medium.'),check:l.href,title:d.title,about:String(d.description||'').slice(0,300),by:'NASA',lic:'Public domain',
      page:'https://images.nasa.gov/details/'+enc(d.nasa_id),site:'NASA',trust:5}}).filter(Boolean)}
/** Scores how well a candidate matches the request (source trust + words + the kind of picture). */
function picScore(c,toks,kind,ask){
  const text=(c.title+' '+c.about+' '+(c.why||'')+' '+c.page).toLowerCase();let sc=c.trust||0;
  const hits=toks.filter(t=>text.includes(t)).length;sc+=Math.min(4,hits*1.5);
  if(toks.length&&!hits)sc-=4;
  const isSvg=/svg/.test(c.mime||'')||/\.svg/i.test(c.src);
  if(PIC_JUNK.test(c.title+' '+c.page)&&!PIC_JUNK.test(ask))sc-=8;
  if(kind==='diagram'){if(isSvg||/diagram|labell?ed|structure|scheme|cycle|anatomy|cross.?section|illustration/i.test(text))sc+=3}
  else if(isSvg||/\b(diagram|map|chart|graph|plot)\b/i.test(c.title))sc-=/\b(map|chart|graph)\b/i.test(ask)?0:3;
  if(c.w&&c.h&&(c.w<400||c.h<300))sc-=10;
  if(c.w&&c.h&&(c.w/c.h>3.2||c.h/c.w>3.2))sc-=3;
  return sc}
async function toB64(url){const r=await fetch(url,{referrerPolicy:'no-referrer'});if(!r.ok)throw new Error('HTTP '+r.status);const b=await r.blob();
  if(!/^image\//.test(b.type)||b.size>2e6)throw new Error('not a picture');
  return {mimeType:b.type,data:await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(String(f.result).split(',')[1]);f.onerror=no;f.readAsDataURL(b)})}}
/** Donxy looks at the candidates and rates 0-10 how well each shows the request. null = it couldn't check. */
async function picCheck(desc,cands,subject,kind){
  try{await dxSdk();if(!DX.sdk||!DX.ai)return null;
    const imgs=(await Promise.allSettled(cands.map(c=>toB64(c.check||c.src)))).map(r=>r.status==='fulfilled'?r.value:null);
    const parts=[];imgs.forEach((im,k)=>{if(im){parts.push({text:'Picture '+(k+1)+':'});parts.push({inlineData:im})}});if(!parts.length)return null;
    parts.push({text:`A university student asked for ${kind==='diagram'?'a diagram':'a picture'} of: "${desc}" (the subject: "${subject}").
Rate each picture from 0 to 10:
9-10: clearly shows exactly the subject as asked${kind==='diagram'?' (a correct, readable diagram)':''}.
7-8: clearly shows the right subject (right species, model, object, place, person or event) as the main thing, even if it doesn't show every detail asked for.
4-6: related to the subject but not quite it, or the subject is small or unclear.
0-3: a different subject, a map, logo, icon, text page, collage, or poor quality.
Reply with JSON only, like [{"n":1,"s":8}], one entry per picture.`});
    for(const name of DX_MODELS){if(DX_COOL[name]>Date.now())continue;
      try{const md=DX.sdk.getGenerativeModel(DX.ai,{model:name,generationConfig:{temperature:0,maxOutputTokens:2048,responseMimeType:'application/json',thinkingConfig:{thinkingLevel:dxThink(name)}}},{timeout:30000});
        const arr=JSON.parse((await md.generateContent(parts)).response.text().replace(/^```(json)?|```$/g,'').trim());
        const sc=cands.map(()=>null);for(const x of arr)if(x&&x.n>=1&&x.n<=cands.length)sc[x.n-1]=+x.s;return sc}
      catch(e){if(/429|quota|resource_exhausted/i.test(String(e&&e.message)))DX_COOL[name]=Date.now()+jitter(60000)}}}
  catch(e){}
  return null}
/** Up to 6 accurate real pictures for the request, best first. Cached on the phone for 30 days. */
async function picFind(q,kind,desc){
  if(!q||PIC_AVOID.test(q)||PIC_AVOID.test(desc||''))return [];const key=['pics2',kind+':'+q.toLowerCase()];const hit=LC.get(key,30*864e5);if(hit)return hit.v;
  const toks=picTokens(q),ask=(desc||'')+' '+q;
  // Several ways of asking, from the exact search words to the main words of the request.
  const core=picTokens(q).slice(0,3).join(' '),fromDesc=picTokens(desc||'').slice(0,4).join(' ');
  const qs=[...new Set([q,core,fromDesc].filter(x=>x&&x.length>2))];
  const jobs=[wpFiles(qs),wdFiles(q).catch(()=>[]),cmSearch(q+(kind==='diagram'?' diagram':''),'incategory:Quality_images',3),cmSearch(q+(kind==='diagram'?' diagram':''),'',1)];
  if(SPACE_RE.test(q))jobs.push(srcNasa(q));
  if(kind!=='diagram')jobs.push(srcStock(q).catch(()=>[]));
  jobs.push(srcWeb(q+(kind==='diagram'?' diagram':'')).catch(()=>[]));
  const got=await Promise.allSettled(jobs),files={},direct=[];
  got.forEach((g,k)=>{if(g.status!=='fulfilled')return;for(const x of g.value){if(x.file){const f=x.file.replace(/^(Image|file):/i,'File:');
      if(!/\.(jpe?g|png|webp|svg|tiff?)$/i.test(f))continue;const o=files[f];if(!o||o.trust<x.trust)files[f]={trust:x.trust,why:(o?o.why+' ':'')+(x.why||'')}}else direct.push(x)}});
  const info=await cmInfo(Object.keys(files)).catch(()=>({}));
  let cands=[...Object.entries(info).map(([f,c])=>Object.assign(c,files[f]||{})),...direct]
    .filter(c=>c.src&&!PIC_AVOID.test(c.title+' '+c.about+' '+c.page)).map(c=>(c.score=picScore(c,toks,kind,ask),c))
    .filter(c=>c.score>0).sort((a,b)=>b.score-a.score);
  const seen=new Set();cands=cands.filter(c=>!seen.has(c.src)&&seen.add(c.src)).slice(0,6);
  if(!cands.length)return [];
  // Donxy checks the best four. Only pictures it rates 7 or more are shown. If it can't check right now,
  // only the most trusted matches are shown (a Wikipedia article's own picture with matching words).
  if(kind==='diagram')cands.forEach(c=>{if(c.check)c.check=c.check.replace(/\/330px-/,'/640px-')});
  const top=cands.slice(0,6),sc=await picCheck(desc||q,top,q,kind);let list;
  if(sc){list=top.map((c,k)=>Object.assign(c,{ok:sc[k]})).filter(c=>c.ok>=7||(c.ok==null&&c.score>=8)).sort((a,b)=>(b.ok??7)-(a.ok??7)||b.score-a.score)}
  else list=cands.filter(c=>c.score>=8).slice(0,3);
  list=list.map(({src,title,by,byUrl,lic,page,site,siteUrl,uid,ok,web})=>({src,title,by,byUrl,lic,page,site,siteUrl,uid,ok,web}));
  if(list.length)LC.put(key,list,200);return list}
/* Donxy makes the picture itself. */
const SVG_SYS=`You are an expert illustrator of clear educational diagrams and friendly illustrations, drawing in SVG.
Reply with ONLY one <svg> element, nothing else: xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600".
Plan the layout first in your head: the main subject large and centred (inside x 190-610), labels around it with thin leader lines, nothing overlapping. Every label must fit inside the picture: left labels use text-anchor="end" with x at least 175, right labels use text-anchor="start" with x at most 625, and labels are short (under 22 characters per line).
Style: a white background rect; soft, harmonious colours (2-4 main colours plus darker outlines); smooth <path> shapes, rounded corners, subtle <linearGradient> or <radialGradient> shading;
labels in <text> with font-family="Arial, sans-serif", font-size 18-24, dark grey #333, correct spelling, short words; a title at the top (font-size 28, bold) when it helps.
Be scientifically accurate for diagrams (correct parts, order and proportions). Use 20 to 120 elements.
Forbidden: <script>, event attributes, <image>, <foreignObject>, external links, CSS @import, markdown fences.
Never draw anything sexual, violent, hateful or offensive; for such a request reply with an empty <svg></svg>.`;
/** Makes the picture's frame fit everything drawn, so no label is cut off at the edges. */
function svgFit(svg){try{const box=document.createElement('div');box.style.cssText='position:absolute;left:-99999px;top:0;width:800px;height:600px;visibility:hidden';
  box.innerHTML=svg;document.body.appendChild(box);const el=box.querySelector('svg');let out=svg;
  if(el){const b=el.getBBox(),vb=el.viewBox&&el.viewBox.baseVal;const v=vb&&vb.width?vb:{x:0,y:0,width:800,height:600};
    const x0=Math.min(v.x,b.x)-12,y0=Math.min(v.y,b.y)-12,x1=Math.max(v.x+v.width,b.x+b.width)+12,y1=Math.max(v.y+v.height,b.y+b.height)+12;
    if(x0<v.x-12||y0<v.y-12||x1>v.x+v.width+12||y1>v.y+v.height+12){el.setAttribute('viewBox',[x0,y0,x1-x0,y1-y0].map(n=>Math.round(n)).join(' '));
      el.setAttribute('width',Math.round(x1-x0));el.setAttribute('height',Math.round(y1-y0));
      const bg=el.querySelector('rect');if(bg&&+bg.getAttribute('width')>=700){bg.setAttribute('x',x0);bg.setAttribute('y',y0);bg.setAttribute('width',x1-x0);bg.setAttribute('height',y1-y0)}
      out=el.outerHTML}}
  box.remove();return out}catch(e){return svg}}
function svgOk(svg){try{const d=new DOMParser().parseFromString(svg,'image/svg+xml');if(d.querySelector('parsererror'))return false;
  return d.querySelectorAll('path,rect,circle,ellipse,polygon,polyline,line,text').length>=6}catch(e){return false}}
async function imgMake(m,P){
  await dxSdk().catch(()=>{});
  const ask={photo:`A realistic, accurate, high-quality photograph of ${P.desc}. Natural light, sharp focus, no text.`,
    diagram:`A clean, scientifically accurate educational diagram of ${P.desc}, on a white background, with clear, correctly spelled labels in a simple sans-serif font.`,
    art:`${P.desc}. Polished, modern, good-looking design suitable for a university student. Only add text that was asked for, spelled exactly.`}[P.kind];
  if(!(DX.noImg>Date.now()))for(const name of IMG_MODELS){
    try{const md=DX.sdk.getGenerativeModel(DX.ai,{model:name,generationConfig:{responseModalities:['TEXT','IMAGE']}},{timeout:60000});
      const r=await md.generateContent(ask);
      const parts=(r.response.candidates&&r.response.candidates[0]&&r.response.candidates[0].content&&r.response.candidates[0].content.parts)||[];
      const p=parts.find(x=>x.inlineData&&/^image\//.test(x.inlineData.mimeType));
      if(p){const bin=atob(p.inlineData.data),u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);
        const blob=new Blob([u],{type:p.inlineData.mimeType}),key='img-'+Date.now().toString(36);try{await slPut(key,blob)}catch(e){}
        m.imgKey=key;m.imgUrl=URL.createObjectURL(blob);m.imgBy='ai';return true}}
    catch(e){if(/429|quota|limit|403|404|not found|billing|permission|unsupported/i.test(String(e&&e.message)))DX.noImg=Date.now()+36e5}}
  // Free: Donxy draws it (the careful model first, it draws better), checked before it's shown.
  const order=[...new Set(['gemini-3.8-flash',...DX_MODELS])];
  for(const name of order){if(DX_COOL[name]>Date.now())continue;
    try{const md=DX.sdk.getGenerativeModel(DX.ai,{model:name,systemInstruction:SVG_SYS,generationConfig:{temperature:0.5,maxOutputTokens:16000,thinkingConfig:{thinkingLevel:dxThink(name)}}},{timeout:90000});
      const svg=cleanSvg((await md.generateContent(`Draw ${P.kind==='diagram'?'a labelled diagram of':P.kind==='photo'?'a detailed, realistic-looking illustration of':''} ${P.desc}`)).response.text());
      if(svg&&svgOk(svg)){m.svg=svgFit(svg);m.imgBy='svg';return true}}
    catch(e){if(/429|quota|resource_exhausted/i.test(String(e&&e.message)))DX_COOL[name]=Date.now()+jitter(60000)}}
  return false}
/** [how]: 'find' a real picture, 'make' one, or leave it to the kind. Falls back to the other way when one fails. */
async function dxImage(i,line,q,how){
  const m=st.chat[i];if(!m)return;const P=imgParse(line,q);
  Object.assign(m,{imgLine:line,imgDesc:P.desc,imgKind:P.kind,imgBusy:how||(P.kind==='art'?'make':'find'),found:null,fk:0,svg:null,imgUrl:null,imgKey:null,imgBy:null});m[1]='';delete m.sys;
  render();scrollChat();
  const first=m.imgBusy;let ok=false;
  for(const step of first==='make'?['make','find']:['find','make']){
    if(step==='find'){const l=await picFind(P.search,P.kind,P.desc).catch(()=>[]);if(l.length){m.found=l;m.imgBy='found';ok=true}}
    else{m.imgBusy='make';render();ok=await imgMake(m,P)}
    if(ok)break}
  m.imgBusy=0;m[1]=ok?(m.body||P.desc.charAt(0).toUpperCase()+P.desc.slice(1)):(m.body||'I couldn\'t find or make that picture right now. Please try again in a minute.');
  if(!ok)m.sys=1;
  render();scrollChat();chatStore()}
function imgHtml(m,i){
  if(m.imgBusy)return `<div class="aimg busy"><div class="tdots ttspin"><i></i><i></i><i></i></div><small>${m.imgBusy==='find'?'Donxy is finding and checking pictures…':'Donxy is making your picture…'}</small></div>`;
  const b=(a,l)=>`<button class="docbtn" ${a}="${i}">${l}</button>`;
  if(m.found&&m.found.length){
    const lnk=(u,t)=>u?`<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:t;
    const n=m.found.length,fk=(m.fk|0)%n,shown=[m.found[fk]].concat(n>1?[m.found[(fk+1)%n]]:[]).filter(Boolean);
    const fig=(f,k)=>{const credit=f.siteUrl?`Photo by ${lnk(f.byUrl,esc(f.by||'unknown'))} on ${lnk(f.siteUrl,esc(f.site))}`
        :`Source: ${lnk(f.page,esc(f.site))}${f.by?' · '+esc(f.by):''}${f.lic?' · '+esc(f.lic):''}`;
      return `<figure class="aimg${k?' second':''}"><img src="${esc(f.src)}" data-found="${i}" data-fk="${(fk+k)%n}" alt="${esc(f.title)}" referrerpolicy="no-referrer" loading="lazy">
      <figcaption class="credit gcap">${esc(f.title).slice(0,110)}. ${credit}${f.ok>=7?' <em class="okpic">✓ Checked</em>':''}</figcaption></figure>`};
    return `<div class="aimgs">${shown.map(fig).join('')}<div class="imgacts">${n>2?b('data-imgnext',`↻ More pictures`):''}${b('data-imgmake','Draw it instead')}${b('data-imgsave','Save')}</div></div>`}
  if(m.imgKey&&!m.imgUrl){slGet(m.imgKey).then(x=>{if(x){m.imgUrl=URL.createObjectURL(x);render()}}).catch(()=>{});return ''}
  const src=m.imgUrl||(m.svg&&svgSrc(m.svg));if(!src)return '';
  return `<figure class="aimg"><img src="${src}" data-imgi="${i}" alt="${esc(m.imgDesc||'Picture made by Donxy')}"><figcaption class="credit"><span>${m.imgBy==='ai'?'Picture made by Donxy':'Drawn by Donxy'}</span></figcaption>
    <div class="imgacts">${m.imgLine?b('data-imgagain','↻ Try again')+b('data-imgfind','Find a real picture'):''}${b('data-imgsave','Save')}</div></figure>`}
// A real picture that won't load is skipped; when none are left, Donxy makes one.
document.addEventListener('error',e=>{const el=e.target;if(!el||el.tagName!=='IMG'||el.dataset.found==null)return;
  const i=+el.dataset.found,m=st.chat[i];if(!m||!m.found)return;m.found.splice(+(el.dataset.fk??m.fk)%m.found.length,1);if(m.found.length)m.fk%=m.found.length;
  if(!m.found.length){m.found=null;if(m.imgLine)dxImage(i,m.imgLine,m.q,'make');return}render()},true);
async function saveImg(m){
  let blob=null;
  if(m.found&&m.found.length){const f=m.found[m.fk%m.found.length];
    if(f.uid&&PHOTO_PROXY)fetch(PHOTO_PROXY+'/unsplash-download?id='+enc(f.uid)).catch(()=>{});
    try{const r=await fetch(f.src,{referrerPolicy:'no-referrer'});if(r.ok)blob=await r.blob()}catch(e){}
    if(!blob){window.open(f.page,'_blank','noopener');return}}
  if(!blob&&m.imgKey)blob=await slGet(m.imgKey).catch(()=>null);
  if(!blob&&m.svg){const img=new Image();img.src=svgSrc(m.svg);await img.decode().catch(()=>{});
    const c=document.createElement('canvas');c.width=1600;c.height=1200;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1600,1200);g.drawImage(img,0,0,1600,1200);
    blob=await new Promise(r=>c.toBlob(r,'image/png'))}
  if(!blob){toast('Couldn\'t save the picture.');return}
  const ext=blob.type==='image/jpeg'?'.jpg':blob.type==='image/webp'?'.webp':'.png';
  const name=(m.imgDesc||'Donxy picture').replace(/[\\/:*?"<>|]+/g,'').slice(0,50)+ext;
  const file=new File([blob],name,{type:blob.type||'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}

/* =====================================================================
   FULL-SCREEN PICTURES: tap a picture to see it full page. Pinch or double-tap to zoom, drag to look around,
   swipe sideways for the next picture, swipe down or tap ✕ to close.
   ===================================================================== */
function ivOpen(img){
  const fi=img.dataset.found,mi=img.dataset.imgi;let list,k=0,m=null;
  if(fi!=null){m=st.chat[+fi];if(!m||!m.found)return;list=m.found.map(f=>({src:f.src,title:f.title,cap:(f.site?'Source: '+f.site:'')+(f.by?' · '+f.by:'')}));k=+img.dataset.fk||0}
  else if(mi!=null){m=st.chat[+mi];list=[{src:img.src,title:m&&m.imgDesc||'Picture by Donxy',cap:m&&m.imgBy==='ai'?'Made by Donxy':'Drawn by Donxy'}]}
  else list=[{src:img.src,title:'Your photo',cap:''}];
  $('#iv')?.remove();
  const host=$('#screen')||document.body;
  host.insertAdjacentHTML('beforeend',`<div class="iv" id="iv" role="dialog" aria-label="Picture"><div class="ivbg"></div><div class="ivstage"><img alt=""></div>
    <div class="ivtop"><span class="ivn"></span><span style="flex:1"></span>${m?'<button class="ivb" data-iv="save" aria-label="Save">'+ic('dl',18)+'</button>':''}<button class="ivb" data-iv="x" aria-label="Close">✕</button></div>
    ${list.length>1?'<button class="ivar l" data-iv="prev" aria-label="Previous">‹</button><button class="ivar r" data-iv="next" aria-label="Next">›</button>':''}
    <div class="ivcap"><b></b><small></small><em>Pinch or double-tap to zoom</em></div></div>`);
  const v=$('#iv'),pic=v.querySelector('.ivstage img'),bg=v.querySelector('.ivbg');
  let s=1,x=0,y=0,dy=0;const apply=(anim)=>{pic.style.transition=anim?'transform .25s ease':'none';pic.style.transform=`translate(${x}px,${y+dy}px) scale(${s})`;
    const f=1-Math.min(1,Math.abs(dy)/400);bg.style.opacity=f;v.querySelectorAll('.ivtop,.ivcap,.ivar').forEach(e=>e.style.opacity=s>1.05||dy?0:1)};
  const show=j=>{k=(j+list.length)%list.length;const it=list[k];pic.src=it.src;s=1;x=y=dy=0;apply();
    v.querySelector('.ivcap b').textContent=it.title||'';v.querySelector('.ivcap small').textContent=it.cap||'';v.querySelector('.ivn').textContent=list.length>1?`${k+1} of ${list.length}`:''};
  const close=()=>{v.classList.add('out');setTimeout(()=>v.remove(),220)};
  show(k);requestAnimationFrame(()=>v.classList.add('in'));
  v.addEventListener('click',e=>{const a=e.target.closest('[data-iv]');if(!a)return;e.stopPropagation();const c=a.dataset.iv;
    if(c==='x')close();else if(c==='next')show(k+1);else if(c==='prev')show(k-1);else if(c==='save'&&m)saveImg(Object.assign(Object.create(m),{fk:k}))});
  // Gestures
  const pts=new Map();let start=null,lastTap=0;
  const clampPan=()=>{const r=pic.getBoundingClientRect(),W=v.clientWidth,H=v.clientHeight,mx=Math.max(0,(pic.offsetWidth*s-W)/2),my=Math.max(0,(pic.offsetHeight*s-H)/2);x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y))};
  const stage=v.querySelector('.ivstage');
  stage.addEventListener('pointerdown',e=>{stage.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const P=[...pts.values()];start={s,x,y,P:P.map(p=>({...p})),d:P.length>1?Math.hypot(P[0].x-P[1].x,P[0].y-P[1].y):0,t:Date.now()}});
  stage.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)||!start)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const P=[...pts.values()];
    if(P.length>1&&start.d){s=Math.max(1,Math.min(5,start.s*Math.hypot(P[0].x-P[1].x,P[0].y-P[1].y)/start.d));clampPan();apply();return}
    const ddx=P[0].x-start.P[0].x,ddy=P[0].y-start.P[0].y;
    if(s>1.02){x=start.x+ddx;y=start.y+ddy;clampPan();apply()}else{dy=Math.abs(ddy)>Math.abs(ddx)?ddy:0;x=Math.abs(ddx)>Math.abs(ddy)?ddx*.6:0;apply()}});
  const up=e=>{if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(pts.size)return;const P=start&&start.P[0];if(!start)return;
    const ddx=e.clientX-P.x,ddy=e.clientY-P.y,quick=Date.now()-start.t<260&&Math.hypot(ddx,ddy)<10;start=null;
    if(quick){const now=Date.now();if(now-lastTap<300){if(s>1.05){s=1;x=y=0}else{s=2.5;const r=stage.getBoundingClientRect();x=(r.width/2-(e.clientX-r.left))*1.5;y=(r.height/2-(e.clientY-r.top))*1.5;clampPan()}apply(true);lastTap=0}else lastTap=now;return}
    if(s<=1.02){if(Math.abs(dy)>110){close();return}if(list.length>1&&Math.abs(x)>50){show(k+(x<0?1:-1));return}x=0;dy=0;apply(true)}};
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  const key=e=>{if(!document.body.contains(v)){removeEventListener('keydown',key);return}if(e.key==='Escape')close();if(e.key==='ArrowRight')show(k+1);if(e.key==='ArrowLeft')show(k-1)};addEventListener('keydown',key);
}
document.addEventListener('click',e=>{const img=e.target.closest&&e.target.closest('.msg .aimg img,.msg img.att');if(!img||e.target.closest('#iv'))return;e.preventDefault();e.stopPropagation();ivOpen(img)},true);

/* =====================================================================
   QUIZ ME: timed multiple-choice quizzes written by Donxy.
   - At least 15 fresh questions per quiz (never repeats recent ones for that course).
   - Multiple choice (1 minute each) or written short answers (2 minutes each, marked flexibly, re-checked by Donxy online).
   - Every answer is explained at the end. When the timer runs out the quiz ends.
   - No chatting during a quiz. Leaving the app ends the quiz: on return the student sees results and the answers.
   ===================================================================== */
if(!D.qzHist)D.qzHist={};if(!Array.isArray(D.qzLog))D.qzLog=[];if(!D.qzBank)D.qzBank={};if(!D.qzBankW)D.qzBankW={};
/* Senior High School (and under 18): no AI, so quizzes come from StudyFlow's own question bank (shs-quiz.json, works offline). */
let SHS_BANK=null;
async function shsBank(){if(SHS_BANK)return SHS_BANK;try{SHS_BANK=await (await fetch('shs-quiz.json')).json()}catch(e){SHS_BANK=null}return SHS_BANK}
const QZ_SEC=60; // seconds per multiple-choice question
const QZW_SEC=120; // written questions get twice as long, since students type
const qzW=()=>aiOK()&&(st.qzType||D.qzType)==='w';
const qzBankOf=w=>w?D.qzBankW:D.qzBank;
/* Written answers: a flexible marker. Accepts other wordings, small spelling slips, numbers within 2%,
   and answers that hold the key words. Online, Donxy re-checks anything not fully right at the end. */
const qzNorm=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9.%²³√π+\-/ ]+/g,' ').replace(/\b(a|an|the|is|are|it|of)\b/g,' ').replace(/\s+/g,' ').trim();
function qzLev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let pr=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const cu=[i];for(let j=1;j<=n;j++)cu[j]=Math.min(pr[j]+1,cu[j-1]+1,pr[j-1]+(a[i-1]===b[j-1]?0:1));pr=cu}return pr[n]}
const qzNear=(a,b)=>a&&b&&(a===b||qzLev(a,b)<=Math.max(1,Math.floor(Math.max(a.length,b.length)*0.2)));
const qzNum=s=>{const m=String(s).replace(/,/g,'').match(/-?\d+(\.\d+)?/g);return m?m.map(Number):[]};
function qzMarkLocal(q,ans){const A=qzNorm(ans);if(!A)return {s:0};const acc=[q.a,...(q.alt||[])].map(qzNorm).filter(Boolean);
  for(const c of acc){if(qzNear(A,c))return {s:1};if(c.length>=3&&(` ${A} `).includes(` ${c} `)&&A.split(' ').length<=c.split(' ').length+4)return {s:1};
    const na=qzNum(A),nc=qzNum(c);if(nc.length===1&&na.length&&na.some(x=>Math.abs(x-nc[0])<=Math.max(1e-9,Math.abs(nc[0])*0.02))&&c.replace(/[-\d.\s]/g,'').length<=6)return {s:1}}
  const keys=(q.k||[]).filter(Boolean);if(keys.length){const words=A.split(' ');let hit=0;
    keys.forEach(k=>{const alts=String(k).split('|').map(qzNorm).filter(Boolean);if(alts.some(t=>(` ${A} `).includes(` ${t} `)||(!t.includes(' ')&&words.some(w=>w.length>3&&qzNear(w,t)))))hit++});
    if(hit===keys.length)return {s:1};if(hit*2>=keys.length)return {s:.5}}
  return {s:0}}
const qzCred=(z,i)=>z.type==='w'?((z.mark&&z.mark[i]&&z.mark[i].s)||0):(z.ans[i]===z.qs[i].a?1:0);
const qzSec=z=>z.sec||QZ_SEC;
const QZ_L=['A','B','C','D'];
const qzKey=q=>String(q||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().slice(0,90);
function qzPick(sub){if(!aiOK()&&!SHS_BANK)shsBank().then(()=>{if($('.qzp'))sheet(qzPickHtml())});
  if(!D.subs.length){notify('Add your courses first','Go to Me › Your courses.');return}
  st.qzSub=sub&&D.subs.includes(sub)?sub:(st.qzSub&&D.subs.includes(st.qzSub)?st.qzSub:(D.subs.slice().sort((a,b)=>mast(a)-mast(b))[0]));if(!st.qzN)st.qzN=15;
  sheet(qzPickHtml())}
function qzPickHtml(){const n=st.qzN||15,past=D.qzLog.filter(x=>x.sub===st.qzSub);const best=past.length?Math.max(...past.map(x=>Math.round(x.score/x.total*100))):null;
  const w=qzW(),mins=n*(w?QZW_SEC:QZ_SEC)/60,bc=qzBankCount(w);
  return `<div class="qzp"><div class="qzp-h"><span class="qzp-ic">${ic('quiz',20)}</span><div><b>Quiz me</b><small>${n} ${w?'written':'multiple-choice'} questions · ${mins} minutes</small></div></div>
  ${!aiOK()?'<!--':''}<small class="qzp-l">How do you want to answer?</small><div class="qzp-src qzp-type"><button class="${!w?'on':''}" data-qztype="mcq"><b>Multiple choice</b><small>Tap A, B, C or D · 1 min each</small></button><button class="${w?'on':''}" data-qztype="w"><b>Written</b><small>Type short answers · 2 min each</small></button></div>
  ${!aiOK()?'-->':''}  <small class="qzp-l">${isSHS()?'Subject':'Course'}</small><div class="qzp-c">${D.subs.map(s=>`<button class="${s===st.qzSub?'on':''}" data-qzsub="${esc(s)}"${!aiOK()&&SHS_BANK&&!SHS_BANK[s]?' style="opacity:.5"':''}>${esc(s)}<i>${!aiOK()&&SHS_BANK&&!SHS_BANK[s]?'soon':mast(s)+'%'}</i></button>`).join('')}</div>
  ${aiOK()?`<small class="qzp-l">Topic <em>(optional)</em></small><input id="qztopic" class="qzp-in" placeholder="e.g. Linked lists, or leave blank for the whole course" maxlength="80" value="${esc(st.qzTopic||'')}">`:''}
  <small class="qzp-l">Length</small><div class="qzp-n">${(aiOK()?[15,20,30]:[10,15]).map(k=>`<button class="${k===n?'on':''}" data-qzn="${k}"><b>${k}</b><small>questions</small></button>`).join('')}</div>
  ${!aiOK()?'<!--':''}<small class="qzp-l">Questions</small><div class="qzp-src"><button class="${!st.qzOff&&navigator.onLine?'on':''}" data-qzoff="0" ${navigator.onLine?'':'disabled'}><b>Fresh from Donxy</b><small>${navigator.onLine?'New questions every time':'Needs internet'}</small></button><button class="${st.qzOff||!navigator.onLine?'on':''}" data-qzoff="1"><b>Offline set</b><small>${bc?bc+' questions ready':'Getting ready…'}</small></button></div>${!aiOK()?'-->':''}
  <div class="qzp-rules"><span>${mins} min timer</span><span>${w?'Marked fairly, explained at the end':'Answers explained'}</span><span>No chatting during the quiz</span></div>
  ${best!=null&&st.qzSub?`<div class="qzp-best">Your best in ${esc(st.qzSub)}: <b>${best}%</b> · ${past.length} quiz${past.length>1?'zes':''} taken</div>`:''}
  <button class="pill full qzp-go" data-act="qzstart">Start quiz</button>
  <p class="qzp-note">Leaving StudyFlow during the quiz ends it, and you'll see your results.</p></div>`}

async function qzStart(){if(!st.qzSub){toast('Choose a course first');return}const sub=st.qzSub,n=st.qzN||15,topic=(($('#qztopic')||{}).value||'').trim().slice(0,80);st.qzTopic=topic;
  if(!aiOK()){const bank=await shsBank();const pool=(bank&&bank[sub])||[];
    if(pool.length<5){notify('No questions for '+sub+' yet','Quizzes are ready for '+Object.keys(bank||{}).filter(k=>D.subs.includes(k)).slice(0,3).join(', ')+(bank?'':'. Connect to the internet once to download them.'));return}
    const used=new Set(D.qzBankUsed||[]),fresh=pool.filter(x=>!used.has(qzKey(x.q))),pick=(fresh.length>=Math.min(n,pool.length)?fresh:pool).slice().sort(()=>Math.random()-.5).slice(0,n);
    D.qzBankUsed=[...(D.qzBankUsed||[]),...pick.map(x=>qzKey(x.q))].slice(-300);
    closeSheet();qzBegin(sub,'',pick.map(x=>{const idx=[0,1,2,3].sort(()=>Math.random()-.5);return {q:x.q,o:idx.map(i=>x.o[i]),a:idx.indexOf(x.a),e:x.e,w:null}}),true,false,'mcq');return}
  const off=st.qzOff||!navigator.onLine,w=qzW();D.qzType=w?'w':'mcq';
  if(off){if(!qzGoOffline(sub,n,w))notify('Offline quiz not ready yet','Connect to the internet once so Donxy can prepare your offline questions.');return}
  closeSheet();const gen=st.qzGen={sub,topic,n,w,at:Date.now()};st.stage='quiz';render();
  // Fresh questions from Donxy, but if they take too long (or Donxy is busy) the offline set starts instead,
  // and the fresh questions, when they arrive, top up the offline set for next time.
  let qs=null,err=null,late=false;
  const make=(w?qzMakeW(sub,topic,n):qzMake(sub,topic,n)).then(r=>{qs=r;return r},e=>{err=e;return null});
  const winner=await Promise.race([make.then(()=>'made'),new Promise(r=>setTimeout(()=>r('slow'),QZ_WAIT))]);
  if(winner==='slow'&&st.qzGen===gen&&qzOffCount(sub,w)>=Math.min(5,n)){
    late=true;st.qzGen=null;qzGoOffline(sub,n,w,true);
    make.then(r=>{if(r&&r.length){qzBankAdd(sub,r,w);save()}});return}
  if(winner==='slow')await make;
  if(st.stage!=='quiz'||st.qzGen!==gen)return; // cancelled while writing
  st.qzGen=null;
  if(!qs||qs.length<Math.min(12,n)){
    if(qzOffCount(sub,w)>=Math.min(5,n)){qzGoOffline(sub,n,w,true);return}
    st.stage='app';render();notify('Couldn\'t make the quiz',err&&/429|quota|busy/i.test(String(err.message||err))?'Donxy is very busy. Try again in a minute.':'Please try again.');return}
  const h=D.qzHist[sub]=(D.qzHist[sub]||[]).concat(qs.map(q=>qzKey(q.q)));if(h.length>240)D.qzHist[sub]=h.slice(-240);
  qzBegin(sub,topic,qs,false,false,w?'w':'mcq')}
/* Offline set helpers. Questions used in an offline quiz are taken OUT of the set (never repeated), and the set is
   topped up with new ones from Donxy whenever the phone is online. */
const QZ_WAIT=20000;
function qzOffCount(sub,w){const b=qzBankOf(w),mine=(b[sub]||[]).length;return mine>=8?mine:Object.values(b).reduce((t,l)=>t+l.length,0)}
function qzBankAdd(sub,qs,w){const b=w?D.qzBankW:D.qzBank;const have=new Set((b[sub]||[]).map(q=>qzKey(q.q)));b[sub]=(b[sub]||[]).concat(qs.filter(q=>!have.has(qzKey(q.q)))).slice(-80)}
function qzGoOffline(sub,n,w,slow){const b=w?D.qzBankW:D.qzBank;const all=Object.entries(b).flatMap(([c,l])=>l.map(q=>({...q,c})));
  const pool=all.filter(q=>q.c===sub);const src=pool.length>=Math.min(n,8)?pool:all;
  if(src.length<5)return false;
  const pick=src.slice().sort(()=>Math.random()-.5).slice(0,n);
  // Take the chosen questions out of the offline set, so the next offline quiz is all new.
  const gone=new Set(pick.map(q=>q.c+'|'+qzKey(q.q)));Object.keys(b).forEach(c=>{b[c]=b[c].filter(q=>!gone.has(c+'|'+qzKey(q.q)))});
  save();setTimeout(()=>qzBankFill(),3000);
  if(slow)toast('Donxy is slow right now, so here\'s your offline set');
  closeSheet();
  if(w){qzBegin(sub,'',pick.map(({c,...q})=>q),true,false,'w');return true}
  qzBegin(sub,'',pick.map(q=>{const idx=[0,1,2,3].sort(()=>Math.random()-.5);return {q:q.q,o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a),e:q.e,w:q.w?idx.map(i=>q.w[i]):null}}),true);return true}
window.addEventListener('online',()=>setTimeout(()=>{try{qzBankFill()}catch(e){}},5000));
function qzBegin(sub,topic,qs,offline,retry,type){const now=Date.now(),w=type==='w',sec=w?QZW_SEC:QZ_SEC;D.qz={sub,topic,qs,type:w?'w':'mcq',sec,ans:qs.map(()=>null),mark:qs.map(()=>null),cur:0,startedAt:now,endsAt:now+qs.length*sec*1000,streak:0,best:0,offline:!!offline,retry:!!retry};
  save();st.qzLive=true;st.stage='quiz';qzTimer();render();view.scrollTop=0}
/* Offline set: after setup (and whenever courses change), Donxy prepares at least 100 questions across the student's courses,
   with a reason for every option, kept on the phone for quizzes without internet. */
let qzBankBusy=false;
async function qzBankFill(){if(qzBankBusy||!navigator.onLine||!D.subs.length||!aiOK())return;qzBankBusy=true;
  try{const per=Math.max(25,Math.ceil(110/D.subs.length));
    for(const c of D.subs){if((D.qzBank[c]||[]).length>=per)continue;
      try{const qs=await qzMake(c,'',Math.min(30,per-(D.qzBank[c]||[]).length),true);D.qzBank[c]=(D.qzBank[c]||[]).concat(qs).slice(-80);save()}catch(e){if(/429|quota|busy/i.test(String(e&&e.message)))break}}
    // Written set too: short-answer questions with a flexible marking scheme.
    for(const c of D.subs){if((D.qzBankW[c]||[]).length>=per)continue;
      try{const qs=await qzMakeW(c,'',Math.min(25,per-(D.qzBankW[c]||[]).length),true);D.qzBankW[c]=(D.qzBankW[c]||[]).concat(qs).slice(-80);save()}catch(e){if(/429|quota|busy/i.test(String(e&&e.message)))break}}
    [D.qzBank,D.qzBankW].forEach(B=>Object.keys(B).forEach(c=>{if(!D.subs.includes(c))delete B[c]}));save()}finally{qzBankBusy=false}}
const qzBankCount=w=>Object.values(qzBankOf(!!w)).reduce((a,l)=>a+l.length,0);
setTimeout(()=>{if(st.stage==='app')qzBankFill()},25000);addEventListener('online',()=>setTimeout(qzBankFill,8000));

async function qzMake(sub,topic,n,bank){await dxSdk();
  const avoid=bank?(D.qzBank[sub]||[]).map(q=>qzKey(q.q)).slice(-80):(D.qzHist[sub]||[]).slice(-60);
  const angles=['definitions and key ideas','applying concepts to short scenarios','calculations or worked steps where the course has them','comparing and contrasting related ideas','common mistakes and misconceptions','real examples from Ghana and everyday life','cause and effect','interpreting a short statement, formula or code snippet'];
  const mix=angles.sort(()=>Math.random()-.5).slice(0,4).join('; ');
  const prompt=`Write a university-level multiple-choice quiz for a student in Ghana.
Course: ${sub}${topic?`\nTopic: ${topic}`:'\nCover a wide spread of this course\'s main topics.'}
Number of questions: exactly ${n+2} (some may be dropped).
Mix: about a third easy, a third medium, a third hard. Focus this time on: ${mix}. Make every question about a different idea.
Rules:
- Each question has exactly 4 options, one clearly correct, three plausible but wrong. No "all of the above" or "none of the above".
- Keep questions under 40 words and options under 15 words. Plain text; write maths with Unicode (x², √, π, ≤, →), no LaTeX.
- "explain" says in 1 or 2 short sentences why the correct answer is right.
- "why" gives, for EACH of the 4 options in order, one short sentence saying why that option is right or wrong.
- Facts must be correct and current. If unsure about a fact, don't use it.
${avoid.length?`- Do NOT repeat or closely rephrase any of these questions the student already had:\n${avoid.map(x=>'  * '+x).join('\n')}`:''}
Reply with JSON only: {"questions":[{"q":"question","options":["","","",""],"answer":<index 0-3 of the correct option>,"explain":"why it is right","why":["","","",""]}]}
Random seed: ${Math.random().toString(36).slice(2,8)}`;
  let last=null;
  for(const mdl of dxPlus()){if(DX_COOL[mdl]>Date.now())continue;
    try{const gc={temperature:0.9,maxOutputTokens:12000,responseMimeType:'application/json'};if(!DX.noThink)gc.thinkingConfig={thinkingLevel:'LOW'};
      const md=dxModel(mdl,{generationConfig:gc},{timeout:70000});
      const t=(await md.generateContent(prompt)).response.text();
      const j=JSON.parse(t.replace(/^```(json)?|```$/g,'').trim());const seen=new Set(avoid);
      const out=[];for(const x of (j.questions||j||[])){const o=(x.options||[]).map(s=>String(s).trim()).filter(Boolean),a=+x.answer,q=String(x.q||x.question||'').trim();
        if(!q||o.length!==4||new Set(o.map(s=>s.toLowerCase())).size!==4||!(a>=0&&a<4))continue;const k=qzKey(q);if(seen.has(k))continue;seen.add(k);
        // Shuffle the options so the right answer isn't always in the same place.
        const w=Array.isArray(x.why)&&x.why.length===4?x.why.map(v=>String(v||'').trim()):null;
        const idx=[0,1,2,3].sort(()=>Math.random()-.5);out.push({q,o:idx.map(i=>o[i]),a:idx.indexOf(a),e:String(x.explain||x.explanation||'').trim(),w:w?idx.map(i=>w[i]):null})}
      if(out.length>=Math.min(12,n))return out.slice(0,n);last=new Error('too few questions')}
    catch(e){last=e;if(/quota|429|resource_exhausted|rate/i.test(String(e&&e.message)))DX_COOL[mdl]=Date.now()+60000;else if(!DX.noThink&&/thinking/i.test(String(e&&e.message)))DX.noThink=true}}
  throw last||new Error('no model')}

// Written quiz: short-answer questions, each with a model answer, other accepted answers and key words.
async function qzMakeW(sub,topic,n,bank){await dxSdk();
  const avoid=bank?(D.qzBankW[sub]||[]).map(q=>qzKey(q.q)).slice(-80):(D.qzHist[sub]||[]).slice(-60);
  const prompt=`Write a university-level SHORT-ANSWER quiz for a student in Ghana. The student types each answer.
Course: ${sub}${topic?`\nTopic: ${topic}`:'\nCover a wide spread of this course\'s main topics.'}
Number of questions: exactly ${n+2} (some may be dropped). About a third easy, a third medium, a third hard. Every question about a different idea.
Rules:
- Each answer must be SHORT: a word, a term, a number (with unit if needed) or a phrase of at most 6 words. Never ask for lists, essays or explanations.
- Ask clearly so there is one right idea, e.g. "What is…", "Name the…", "Calculate…", "Which law…". Questions under 35 words. Plain text; maths in Unicode (x², √, π), no LaTeX.
- "answer": the model answer. "alt": up to 6 other answers that also deserve full marks (synonyms, abbreviations, other forms, equivalent numbers or units).
- "keys": 1 to 3 essential key words that a correct answer must contain; give alternatives in one key with "|" (e.g. "mitochondria|mitochondrion").
- "explain": 1 or 2 short sentences explaining the answer.
- Facts must be correct and current. If unsure about a fact, don't use it.
${avoid.length?`- Do NOT repeat or closely rephrase any of these questions:\n${avoid.map(x=>'  * '+x).join('\n')}`:''}
Reply with JSON only: {"questions":[{"q":"question","answer":"","alt":[""],"keys":[""],"explain":""}]}
Random seed: ${Math.random().toString(36).slice(2,8)}`;
  let last=null;
  for(const mdl of dxPlus()){if(DX_COOL[mdl]>Date.now())continue;
    try{const gc={temperature:0.9,maxOutputTokens:10000,responseMimeType:'application/json'};if(!DX.noThink)gc.thinkingConfig={thinkingLevel:'LOW'};
      const md=dxModel(mdl,{generationConfig:gc},{timeout:70000});
      const j=JSON.parse((await md.generateContent(prompt)).response.text().replace(/^```(json)?|```$/g,'').trim());const seen=new Set(avoid),out=[];
      for(const x of (j.questions||j||[])){const q=String(x.q||x.question||'').trim(),a=String(x.answer||'').trim();if(!q||!a||a.split(/\s+/).length>8)continue;
        const k=qzKey(q);if(seen.has(k))continue;seen.add(k);
        out.push({t:'w',q,a,alt:(Array.isArray(x.alt)?x.alt:[]).map(v=>String(v||'').trim()).filter(Boolean).slice(0,6),k:(Array.isArray(x.keys)?x.keys:[]).map(v=>String(v||'').trim()).filter(Boolean).slice(0,3),e:String(x.explain||'').trim()})}
      if(out.length>=Math.min(10,n))return out.slice(0,n);last=new Error('too few questions')}
    catch(e){last=e;if(/quota|429|resource_exhausted|rate/i.test(String(e&&e.message)))DX_COOL[mdl]=Date.now()+60000;else if(!DX.noThink&&/thinking/i.test(String(e&&e.message)))DX.noThink=true}}
  throw last||new Error('no model')}
// At the end of a written quiz, Donxy fairly re-marks answers the quick marker didn't give full marks, with a short comment.
async function qzMarkAI(z){const todo=z.qs.map((q,i)=>({q,i,a:z.ans[i]})).filter(x=>x.a&&String(x.a).trim()&&(!z.mark[x.i]||z.mark[x.i].s<1));
  if(!todo.length||!navigator.onLine)return;
  try{await dxSdk();const prompt=`You are a fair, flexible university examiner marking short typed answers.
Give full marks (1) when the answer means the same as the model answer, even with different wording, synonyms, abbreviations, an equivalent number or unit, or small spelling mistakes.
Give half marks (0.5) when it is partly right or incomplete. Give 0 when it is wrong or off-topic.
For each item add "fb": one short, kind sentence telling the student what was right or missing.
Items:\n${todo.map(x=>JSON.stringify({i:x.i,question:x.q.q,model:x.q.a,also_accept:x.q.alt||[],student:String(x.a).slice(0,200)})).join('\n')}
Reply with JSON only: {"marks":[{"i":0,"score":1,"fb":""}]}`;
    for(const mdl of dxPlus()){if(DX_COOL[mdl]>Date.now())continue;
      try{const gc={temperature:0.1,maxOutputTokens:4000,responseMimeType:'application/json'};if(!DX.noThink)gc.thinkingConfig={thinkingLevel:'LOW'};
        const md=dxModel(mdl,{generationConfig:gc},{timeout:30000});
        const j=JSON.parse((await md.generateContent(prompt)).response.text().replace(/^```(json)?|```$/g,'').trim());
        (j.marks||[]).forEach(m=>{const i=+m.i,sc=+m.score;if(!(i>=0&&i<z.qs.length)||!z.ans[i])return;z.mark[i]={s:sc>=.75?1:sc>=.25?.5:0,fb:String(m.fb||'').trim().slice(0,240),ai:1}});return}
      catch(e){if(/quota|429|resource_exhausted|rate/i.test(String(e&&e.message)))DX_COOL[mdl]=Date.now()+60000}}}catch(e){}}

let qzT=null;
function qzTimer(){clearInterval(qzT);qzT=setInterval(()=>{const z=D.qz;if(!z||z.done){clearInterval(qzT);return}
  const left=Math.max(0,Math.round((z.endsAt-Date.now())/1000)),el=$('#qzt');
  if(el){el.textContent=Math.floor(left/60)+':'+pad(left%60);el.parentElement.classList.toggle('low',left<=60)}
  const bar=$('#qztb');if(bar)bar.style.transform=`scaleX(${left/(z.qs.length*qzSec(z))})`;
  if(left<=0)qzFinish('time')},1000)}

function qzAnswer(i){const z=D.qz;if(!z||z.done||z.ans[z.cur]!=null)return;z.ans[z.cur]=i;const ok=i===z.qs[z.cur].a;
  z.streak=ok?(z.streak||0)+1:0;z.best=Math.max(z.best||0,z.streak);save();try{navigator.vibrate?.(ok?12:[30,40,30])}catch(e){}
  render();if(ok&&z.streak>=3&&z.streak%3===0)confetti();
  // Wrong: no explanation now (it waits for the results); move on by itself.
  {const at=z.cur;setTimeout(()=>{if(D.qz===z&&!z.done&&z.cur===at)qzNext()},1100)}}
// Written: save the typed answer (marked quietly), then move on. Results and explanations come at the end.
function qzAnswerW(skip){const z=D.qz;if(!z||z.done||z.ans[z.cur]!=null)return;const el=$('#qzw'),v=skip?'':String((el&&el.value)||'').trim().slice(0,200);
  if(!skip&&!v){toast('Type your answer, or tap Skip');el&&el.focus();return}
  z.ans[z.cur]=v||'';z.mark[z.cur]=v?qzMarkLocal(z.qs[z.cur],v):{s:0};save();render();
  const at=z.cur;setTimeout(()=>{if(D.qz===z&&!z.done&&z.cur===at)qzNext()},700)}
function qzNext(){const z=D.qz;if(!z)return;if(z.cur<z.qs.length-1){z.cur++;save();render();view.scrollTop=0}else qzFinish('done')}

/* Ends the quiz: why = 'done' | 'time' | 'quit' | 'left'. Mastery and XP follow the score. */
function qzFinish(why){const z=D.qz;if(!z||z.done)return;clearInterval(qzT);z.done=true;z.why=why;z.endedAt=Math.min(Date.now(),z.endsAt);
  if(z.type==='w'){D.qzLast=z;D.qz=null;st.qzLive=false;st.qzMarking=true;save();st.stage='quizres';render();
    Promise.race([qzMarkAI(z),new Promise(r=>setTimeout(r,35000))]).finally(()=>{st.qzMarking=false;qzSettle(z)});return}
  qzSettle(z)}
function qzSettle(z){
  const right=z.qs.reduce((a,_,i)=>a+qzCred(z,i),0),answered=z.ans.filter(a=>a!=null&&a!=='').length,wrong=answered-right;
  const sub=D.subs.find(s=>s===z.sub);if(sub){D.mastery[sub]=Math.max(0,Math.min(100,Math.round(mast(sub)+Math.max(-15,Math.min(25,right*2-wrong)))));mLog(sub,{qT:answered,qR:right})}
  D.xp=(D.xp||0)+Math.round(right*5);D.qzLog.push({sub:z.sub,type:z.type||'mcq',score:right,total:z.qs.length,at:Date.now(),secs:Math.round((z.endedAt-z.startedAt)/1000)});if(D.qzLog.length>200)D.qzLog=D.qzLog.slice(-200);
  D.qzLast=z;D.qz=null;st.qzLive=false;st.qzRev='miss';save();st.stage='quizres';render();view.scrollTop=0;
  if(right/z.qs.length>=0.8)setTimeout(confetti,400)}

function quizScreen(){
  if(st.qzGen){const g=st.qzGen;return `<div class="qz qzgen"><button class="ibtn qzx" data-act="qzcancel" aria-label="Cancel">${ic('back',18)}</button>
    <div class="qzgen-m"><div class="qzgen-orb">${DONXY()}</div><b>Donxy is writing ${g.n} fresh ${g.w?'written ':''}questions</b><small>${esc(g.sub)}${g.topic?' · '+esc(g.topic):''}</small>
    <div class="qzgen-dots"><i></i><i></i><i></i></div>
    <div class="qzgen-tips"><span>You'll have ${g.n*(g.w?2:1)} minutes</span>${g.w?'<span>Short answers: a word, a number or a phrase</span>':''}<span>Every answer is explained</span><span>Get 3 in a row for a streak</span></div></div></div>`}
  const z=D.qz;if(!z){st.stage='app';return home()}
  const q=z.qs[z.cur],a=z.ans[z.cur],done=a!=null,ok=a===q.a,left=Math.max(0,Math.round((z.endsAt-Date.now())/1000)),right=z.ans.filter((x,i)=>x===z.qs[i].a).length,W=z.type==='w',tot=z.qs.length*qzSec(z);
  return `<div class="qz"><div class="qzh"><button class="ibtn" data-act="qzquit" aria-label="End quiz">✕</button>
    <div class="qzh-m"><small>${esc(z.sub)}</small><div class="qzseg">${z.qs.map((x,i)=>`<i class="${z.ans[i]==null?(i===z.cur?'cur':''):W?'ans':z.ans[i]===x.a?'ok':'no'}"></i>`).join('')}</div></div>
    <div class="qzt ${left<=60?'low':''}"><span></span><b id="qzt">${Math.floor(left/60)}:${pad(left%60)}</b></div></div>
   <div class="qztbar"><i id="qztb" style="transform:scaleX(${left/tot})"></i></div>
   <div class="qzstat"><span>Question <b>${z.cur+1}</b> of ${z.qs.length}</span><span class="qzst">${W?`${z.ans.filter(x=>x!=null).length} answered`:z.streak>=2?`${z.streak} in a row`:`${right} correct`}</span></div>
   <div class="qzq" key="${z.cur}"><p>${esc(q.q)}</p></div>
   ${W?`<div class="qzw ${done?'sent':''}"><input id="qzw" ${done?'disabled':''} value="${done?esc(a):''}" placeholder="Type a short answer" maxlength="200" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send"><div class="qzw-b"><button class="pill soft" data-act="qzwskip" ${done?'disabled':''}>Skip</button><button class="pill" data-act="qzwsend" ${done?'disabled':''}>Submit →</button></div></div>
   ${done?`<div class="qzex qzmove" style="background:#EFEAFF;color:#4B33C9"><b>${a?'Answer saved ✓ Moving on…':'Skipped. Moving on…'}</b><p>Donxy marks every answer fairly and explains them at the end.</p></div>`:`<p class="qzhint">A word, a number or a short phrase is enough. Small spelling slips are fine.</p>`}`:`<div class="qzo">${q.o.map((o,i)=>{const cls=done?(ok?(i===q.a?'ok':'dim'):(i===a?'no':'dim')):'';return `<button class="${cls}" data-qza="${i}" ${done?'disabled':''}><span>${QZ_L[i]}</span><em>${esc(o)}</em>${done&&ok&&i===q.a?'<b>✓</b>':done&&!ok&&i===a?'<b>✕</b>':''}</button>`}).join('')}</div>
   ${done&&ok?`<div class="qzex ok qzmove"><b>${['Correct!','Nice one!','Spot on!','You got it!'][z.cur%4]} Moving on…</b><p>Every answer is explained at the end.</p></div>`:done?`<div class="qzex no qzmove"><b>Not this time. Moving on…</b><p>You'll see the right answer and why at the end.</p></div>`:`<p class="qzhint">Pick an answer. Every answer is explained at the end.</p>`}`}
  </div>`}

function quizResults(){const z=D.qzLast;if(!z){st.stage='app';return home()}
  if(st.qzMarking)return `<div class="qz qzgen"><div class="qzgen-m"><div class="qzgen-orb">${DONXY()}</div><b>Donxy is marking your answers</b><small>Fairly: other wordings and small spelling slips count</small><div class="qzgen-dots"><i></i><i></i><i></i></div></div></div>`;
  const W=z.type==='w',n=z.qs.length,cr=i=>qzCred(z,i),blank=i=>z.ans[i]==null||z.ans[i]==='',skip=z.qs.filter((_,i)=>blank(i)).length,part=W?z.qs.filter((_,i)=>!blank(i)&&cr(i)===.5).length:0,right=z.qs.filter((_,i)=>cr(i)===1).length,wrong=n-right-skip-part,score=z.qs.reduce((a,_,i)=>a+cr(i),0),pct=Math.round(score/n*100),secs=Math.round((z.endedAt-z.startedAt)/1000);
  const [title,emoji]=pct>=90?['Outstanding','']:pct>=75?['Great work','']:pct>=60?['Good effort','']:pct>=40?['Keep going','']:['Let\'s review',''];
  const C=2*Math.PI*52,why={time:'Time ran out, so the quiz ended.',left:'You left StudyFlow, so the quiz ended automatically.',quit:'You ended the quiz early.',done:''}[z.why||'done'];
  const list=z.qs.map((q,i)=>({q,i,a:z.ans[i]})).filter(x=>st.qzRev==='all'||cr(x.i)<1);
  return `<div class="qzr"><div class="qzr-top"><div class="qzr-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="t"/><circle cx="60" cy="60" r="52" class="p" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct/100)}"/></svg><span><b data-count="${pct}">${pct}%</b><small>${W?(Math.round(score*2)/2)+' of '+n:right+' of '+n}</small></span></div>
   <h1>${emoji} ${title}</h1>${z.retry?'<div class="qzr-why" style="background:#EFEAFF;color:#5B3FD1">Second try</div>':''}<p>${esc(z.sub)}${z.topic?' · '+esc(z.topic):''}</p>${why?`<div class="qzr-why">${why}</div>`:''}</div>
   <div class="qzr-st" ${W?'style="grid-template-columns:repeat(5,1fr)"':''}><div><b class="g">${right}</b><small>Correct</small></div>${W?`<div><b style="color:#C27A12">${part}</b><small>Partly</small></div>`:''}<div><b class="r">${wrong}</b><small>Wrong</small></div><div><b>${skip}</b><small>${W?'Skipped':'Not answered'}</small></div><div><b>${Math.floor(secs/60)}:${pad(secs%60)}</b><small>Time</small></div></div>
   <div class="qzr-xp">+${Math.round(score*5)} XP · Best streak ${z.best||0} · ${esc(z.sub)} mastery now ${mast(z.sub)}%</div>
   <div class="qzr-tabs"><button class="${st.qzRev!=='all'?'on':''}" data-qzrev="miss">To review (${wrong+skip+part})</button><button class="${st.qzRev==='all'?'on':''}" data-qzrev="all">All questions</button></div>
   <div class="qzr-list">${list.length?list.map(({q,i,a})=>W?qzRevW(z,q,i,a):`<div class="qzr-it ${a==null?'skip':a===q.a?'ok':'no'}"><small>Question ${i+1} · ${a==null?'Not answered':a===q.a?'Correct':'Wrong'}</small><p>${esc(q.q)}</p>
     ${a!=null&&a!==q.a?`<div class="qzr-a no"><span>${QZ_L[a]}</span>Your answer: ${esc(q.o[a])}</div>${q.w&&q.w[a]?`<div class="qzr-w">✕ ${esc(q.w[a])}</div>`:''}`:''}<div class="qzr-a ok"><span>${QZ_L[q.a]}</span>${a===q.a?'Your answer: ':'Correct: '}${esc(q.o[q.a])}</div>${q.e?`<div class="qzr-e">${esc(q.e)}</div>`:''}</div>`).join(''):`<div class="qzr-none">Nothing to review. You got every question right!</div>`}</div>
   <div class="qzr-b">${wrong+skip+part>0&&!z.retry?`<button class="pill full qzretry" data-act="qzretry">Try this quiz again <small>one more chance</small></button>`:''}<button class="pill full ${wrong+skip+part>0&&!z.retry?'soft':''}" data-act="qzagain">New quiz on ${esc(z.sub)}</button><button class="pill full soft" data-act="qzdone">Done</button></div></div>`}

function qzRevW(z,q,i,a){const m=z.mark&&z.mark[i]||{s:0},s=a?m.s:null,lab=s==null?'Not answered':s===1?'Correct':s===.5?'Partly right':'Wrong';
  return `<div class="qzr-it ${s==null?'skip':s===1?'ok':s===.5?'part':'no'}"><small>Question ${i+1} · ${lab}</small><p>${esc(q.q)}</p>
   ${a?`<div class="qzr-a ${s===1?'ok':s===.5?'pt':'no'}"><span>${ic('pen',20)}</span>Your answer: ${esc(a)}</div>`:''}${s!==1?`<div class="qzr-a ok"><span></span>Model answer: ${esc(q.a)}${q.alt&&q.alt.length?` <i style="opacity:.75;font-style:normal">(also: ${esc(q.alt.slice(0,3).join(', '))})</i>`:''}</div>`:''}
   ${m.fb?`<div class="qzr-w" style="color:#4B33C9">${esc(m.fb)}</div>`:''}${q.e?`<div class="qzr-e">${esc(q.e)}</div>`:''}</div>`}
function qzClick(d){
  if(d.qztype){st.qzType=d.qztype;D.qzType=d.qztype;save();st.qzTopic=($('#qztopic')||{}).value||'';$('#sheetBody').innerHTML=sheetBody(qzPickHtml());return true}
  if(d.qzsub){st.qzSub=d.qzsub;st.qzTopic=($('#qztopic')||{}).value||'';$('#sheetBody').innerHTML=sheetBody(qzPickHtml());return true}
  if(d.qzoff!=null){st.qzOff=d.qzoff==='1';st.qzTopic=($('#qztopic')||{}).value||'';$('#sheetBody').innerHTML=sheetBody(qzPickHtml());return true}
  if(d.qzn){st.qzN=+d.qzn;st.qzTopic=($('#qztopic')||{}).value||'';$('#sheetBody').innerHTML=sheetBody(qzPickHtml());return true}
  if(d.qza!=null){qzAnswer(+d.qza);return true}
  if(d.qzrev){st.qzRev=d.qzrev;render();return true}
  switch(d.act){
    case 'qzpick':qzPick();return true;
    case 'qzstart':qzStart();return true;
    case 'qznext':qzNext();return true;
    case 'qzwsend':qzAnswerW(false);return true;
    case 'qzwskip':qzAnswerW(true);return true;
    case 'qzcancel':st.qzGen=null;st.stage='app';render();return true;
    case 'qzquit':sheet(`<b class="shtt">End the quiz now?</b><p class="mute" style="font-size:14px;margin:0 0 14px">Questions you haven't answered count as not answered. You'll see your results and the right answers.</p>
      <div class="row" style="gap:8px"><button class="pill full soft" data-act="qzstay">Keep going</button><button class="pill full" data-act="qzend">End quiz</button></div>`);return true;
    case 'qzstay':closeSheet();return true;
    case 'qzend':closeSheet();qzFinish('quit');return true;
    case 'qzagain':qzPick(D.qzLast&&D.qzLast.sub);return true;
    case 'qzretry':{const z=D.qzLast;if(!z||z.retry)return true;if(z.type==='w'){qzBegin(z.sub,z.topic,z.qs.slice().sort(()=>Math.random()-.5),z.offline,true,'w');return true}qzBegin(z.sub,z.topic,z.qs.map(q=>{const idx=[0,1,2,3].sort(()=>Math.random()-.5);return {...q,o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a),w:q.w?idx.map(i=>q.w[i]):null}}).sort(()=>Math.random()-.5),z.offline,true);return true}
    case 'qzdone':st.stage='app';render();return true}
  return false}

// Enter submits a written answer.
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='qzw'){e.preventDefault();qzAnswerW(false)}});
// Leaving the app during a quiz ends it; coming back shows the results.
document.addEventListener('visibilitychange',()=>{const z=D.qz;if(!z||z.done)return;
  if(document.hidden){z.left=Date.now();save()}else if(z.left)qzFinish('left')});
addEventListener('pagehide',()=>{const z=D.qz;if(z&&!z.done){z.left=Date.now();save()}});

// Welcome back: after a day away, a friendly nudge when StudyFlow opens.
setTimeout(()=>{if(st.stage==='app'&&D.nudges!==false&&D.lastSeen&&Date.now()-D.lastSeen>18*36e5){const [t,b]=nudgeText(new Date().getHours()>=15,Math.floor(Date.now()/864e5));notify(t,b)}D.lastSeen=Date.now();save()},6500);
document.addEventListener('visibilitychange',()=>{if(document.hidden){D.lastSeen=Date.now();save()}});
if(DBG){window.qzBankFill=qzBankFill;window.qzMarkLocal=qzMarkLocal;window.qzBegin=qzBegin}

/* =====================================================================
   NOTES: record a lesson (class, study, church) and Donxy writes the notes:
   key points, assignments, deadlines, announcements and exam hints, not a word-for-word transcript.
   Students can also type their own notes. Recordings stay on this phone (IndexedDB).
   ===================================================================== */
if(!Array.isArray(D.notes))D.notes=[];
const NK={class:['','Class'],study:['','Study'],church:['','Church'],other:['','Event & more']};
const NREC={rec:null,parts:[],t0:0,acc:0,paused:false,timer:null,chunk:null,stream:null,an:null,lock:null,kind:'class',course:'',id:0};
const NCHUNK=20*60*1000;   // a new file every 20 minutes, so long lessons stay easy to send
function nowClass(){const now=new Date(),d=dIdx(now),m=now.getHours()*60+now.getMinutes();const c=classesOn(d).find(c=>m>=toM(c.s)-15&&m<=toM(c.e)+10);return c?c.sub:''}
function notesLink(){return canUse()&&!aiOK()?`<button class="slmine solo in" data-act="notesopen"><span>${ic('pen',20)}</span><span class="t"><b>My notes</b><small>${D.notes.length?D.notes.length+' note'+(D.notes.length>1?'s':'')+' · ':''}Write and organise your class notes</small></span></button>`:aiOK()?`<button class="slmine solo in" data-act="notesopen"><span>${ic('mic',20)}</span><span class="t"><b>My notes</b><small>${D.notes.length?D.notes.length+' note'+(D.notes.length>1?'s':'')+' · ':''}Record a lesson and Donxy writes the notes</small></span><i>›</i></button>`:''}
/* Making Notes easy to find:
   - on Home, while a class is on: "<course> is on now · Record it" (one tap starts the recorder with that course)
   - for students who haven't tried Notes yet: a small "New" banner until they open it or close it
   - in Learn: a dark card with a glowing orb, right under the lessons */
function notesBanner(){if(!aiOK()||NREC.rec)return '';
  const c=nowClass(),k='cls|'+todayStr()+'|'+c;
  const orb='<span class="nbo"><i></i><span>'+DONXY()+'</span></span>';
  if(c&&D.nbanX!==k)return `<div class="nban in"><button class="nbm" data-act="nrec2">${orb}<span class="nbt"><small><i class="nbdot"></i><span class="nbc">On now · ${esc(c)}</span></small><b>Record this class</b></span><span class="nbg">Record</span></button><button class="nbx" data-act="nbanx" data-nbk="${esc(k)}" aria-label="Not now">${ic('close',14)}</button></div>`;
  return ''}
// Home: a small dark "Notes" pill beside Ask Donxy. A red dot pulses while recording, a NEW dot shows until first opened.
function notesPill(){if(!canUse())return '';if(!aiOK())return `<button class="npill" data-act="notesopen" aria-label="My notes"><span class="npo"><i></i></span><span>Notes</span></button>`;const r=!!NREC.rec,busy=D.notes.some(x=>x.status==='making');
  return `<button class="npill ${r?'rec':''}" data-act="${r?'nrec2':'notesopen'}" aria-label="${r?'Recording '+nClock(nElapsed())+', open notes':'Notes'+(!D.notesSeen?' NEW':'')+': record a lesson'}"><span class="npo"><i></i><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg></span><b>${r?nClock(nElapsed()):'Notes'}</b> ${!D.notesSeen&&!r?'<em>NEW</em>':busy?'<em class="b"></em>':''}</button>`}
// Learn: a slim one-row Notes card (icon, title and line, Record, My notes). Compact so Learn doesn't feel crowded.
function notesLearnCard(){if(!canUse())return '';const n=D.notes.length,ai=aiOK(),r=!!NREC.rec;
  const mic='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';
  const pen='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 19.5l1-4.1L15.8 5.1a2 2 0 0 1 2.9 0l.2.2a2 2 0 0 1 0 2.9L8.6 18.5z"/><path d="M13.8 7.1l3.1 3.1"/></svg>';
  return `<div class="lxn2 in"><span class="lxn2-ic">${ai?mic:pen}</span><div class="lxn2-t"><b>${ai?'Record a lesson':'Class notes'}</b><small>${ai?'Donxy writes the notes':'Write them, keep them neat'}${n?` · ${n} saved`:''}</small></div>
   <button class="lxn2-go ${r?'rec':''}" data-act="${ai?'nrec2':'nwrite'}">${ai?`<i></i>${r?'Recording':'Record'}`:'Write'}</button><button class="lxn2-my" data-act="notesopen" aria-label="My notes">${ic('doc',18)}</button></div>`}
const nWhen=x=>{const d=new Date(x.at);return `${DAYL[dIdx(d)]} ${d.getDate()} ${d.toLocaleDateString('en-GB',{month:'short'})} · ${t12(d.getHours()*60+d.getMinutes())}`};
const nTitle=x=>x.kind==='church'?(x.course||'Church service'):(x.course||NK[x.kind][1]+' notes');
const nDur=s=>s>=3600?Math.floor(s/3600)+' h '+Math.round(s%3600/60)+' min':Math.max(1,Math.round(s/60))+' min';

function notesScreen(){const nv=st.nv;
  if(nv.rec)return notesRecorder();
  if(nv.write)return notesWriter();
  if(nv.id){const x=D.notes.find(n=>n.id===nv.id);if(!x){st.nv={};return notesScreen()}return noteView(x)}
  const list=D.notes.slice().sort((a,b)=>b.at-a.at),q=(nv.q||'').toLowerCase(),f=list.filter(x=>!q||(nTitle(x)+' '+(x.md||'')).toLowerCase().includes(q));
  return `<div class="row" style="gap:12px;margin-top:4px"><button class="ibtn" data-act="notesback" aria-label="Back">${ic('back',18)}</button><div style="flex:1"><b style="font-size:17px">My notes</b><div class="mute" style="font-size:12px">From your classes, study and church</div></div></div>
  <div class="nchoose in"><button class="nch rec" data-act="nrec"><span class="nbo"><i></i><span>${DONXY()}</span></span><b>Record</b><small>Donxy listens and writes the notes</small><em>● Start</em></button>
   <button class="nch wr" data-act="nwrite"><span class="nwi"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg></span><b>Write</b><small>Type your own, with handy layouts</small><em>✎ New note</em></button></div>
  ${list.length>3?`<label class="lx-search in" style="margin-top:12px"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input id="nq" placeholder="Search your notes" value="${esc(nv.q||'')}" autocomplete="off"></label>`:''}
  ${nv.sel?`<div class="nselbar in"><button data-act="nselx" aria-label="Cancel">${ic('close',16)}</button><b>${nv.sel.length} selected</b><button class="all" data-act="nselall">${nv.sel.length===f.length?'Clear':'Select all'}</button><button class="del" data-act="nseldel" ${nv.sel.length?'':'disabled'}>Delete</button></div>`:''}
  ${f.length?`<div class="nlist">${f.map((x,i)=>`<button class="ncard in ${nv.sel?'selm':''} ${nv.sel&&nv.sel.includes(x.id)?'picked':''}" style="animation-delay:${Math.min(i,8)*40}ms" data-note="${x.id}" data-lp="note" data-lpid="${x.id}">${nv.sel?`<span class="nchk">${nv.sel.includes(x.id)?'✓':''}</span>`:''}<span class="nk">${NK[x.kind][0]}</span><span class="nt"><b>${esc(x.topic?x.topic+' · '+nTitle(x):nTitle(x))}</b><small>${nWhen(x)}${x.dur?' · '+nDur(x.dur):''}</small><em class="ns ${x.status}">${{ready:x.typed?'Written by you':'Notes ready',making:'Donxy is writing…',waiting:navigator.onLine?'Waiting for Donxy…':'Waiting for internet…',failed:'Couldn\'t make notes · tap to retry',empty:'No lesson heard'}[x.status]||''}</em></span><i>›</i></button>`).join('')}</div>`
   :`<div class="card in" style="margin-top:14px;padding:16px"><b>${q?'No notes match that':'No notes yet'}</b><div class="mute" style="font-size:13px">${q?'Try another word.':!aiOK()?'Tap New note to write your first one. Add headings, key points and to-dos, and StudyFlow reminds you of any dates you write down.':'Tap Record when your lecture starts. Put your phone near the lecturer and keep StudyFlow open. Donxy will pull out the key points, assignments and anything important.'}</div></div>`}
  ${aiOK()?'':'<!--'}<p class="mute" style="font-size:11.5px;margin:12px 4px 0">Recordings stay on this phone. Donxy listens to them online to write your notes. Ask your lecturer if recording is allowed.</p>${aiOK()?'':'-->'}`}

function nChips(){const kind=NREC.kind;return `<div class="chips nkind">${Object.entries(NK).map(([k,[e,l]])=>`<button class="chip ${kind===k?'on':''}" data-nkind="${k}">${e} ${l}</button>`).join('')}</div>
  ${kind==='church'||kind==='other'?`<label class="fld" style="margin-top:8px"><span style="flex:1"><small>${kind==='church'?'Title (optional)':'What is it? (optional)'}</small><input id="ntitle" value="${esc(NREC.course)}" placeholder="${kind==='church'?'Sunday service':'e.g. SRC meeting, career fair, workshop'}" autocomplete="off" style="width:100%;border:0;background:none;font-weight:600;font-size:15px;font-family:inherit;color:var(--ink);outline:none"></span></label>
   ${kind==='other'?`<div class="chips nevt">${['Meeting','Seminar','Workshop','Conference','Interview','Group work','Orientation','Talk'].map(t=>`<button class="chip ${NREC.course===t?'on':''}" data-nevt="${t}">${t}</button>`).join('')}</div>`:''}`
   :`<div class="chips ncourse">${D.subs.map(s=>`<button class="chip ${NREC.course===s?'on':''}" data-ncourse="${esc(s)}">${esc(short(s))}</button>`).join('')}</div>`}`}
function notesRecorder(){const on=!!NREC.rec,sec=nElapsed(),ps=NREC.paused;
  const who=on?esc(NREC.kind==='church'?(NREC.course||'Church service'):NREC.course||NK[NREC.kind][1]):'';
  return `${on?'':`<div class="row" style="gap:12px;margin-top:4px"><button class="ibtn" data-act="nrecback" aria-label="Back">${ic('back',18)}</button><div style="flex:1"><b style="font-size:17px">Record</b><div class="mute" style="font-size:12px">Choose what it is, then tap Donxy</div></div></div><h2>What is it?</h2>${nChips()}`}
  <div class="nstage ${nDark()?'dark':'light'} in ${on?'live':''} ${ps?'paused':''}">
   <i class="nau a1"></i><i class="nau a2"></i><i class="ngrain"></i>
   ${on?'<button class="nmin" data-act="nrecmin" aria-label="Keep recording and use StudyFlow"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button>':''}
   <div class="ntop">${on?`<span class="nst"><i></i>${ps?'Paused':'Listening'}</span><span class="nwho">${who}</span>`:`<span class="nst idle"><i></i>Ready</span><span class="nwho">Donxy will listen and write your notes</span>`}</div>
   <div class="nsph" id="norb"><canvas id="nsph" aria-hidden="true"></canvas>
    <button class="nface" data-act="${on?(ps?'nrecresume':'nrecpause'):'nrecstart'}" aria-label="${on?(ps?'Resume':'Pause'):'Start recording'}"><span class="nring2"></span><span class="nfx">${DONXY()}</span></button></div>
   <span class="nfoc">Main-speaker focus on</span>
   <b class="ntime" id="ntime">${on?nClock(sec):'00:00'}</b>
   <small class="nhint">${on?(ps?'Tap Donxy to carry on':IOS?'Tap ⌄ to use StudyFlow while it records. Keep the screen on: locking the phone pauses it.':'Tap ⌄ to use StudyFlow while it records. For screen-off recording, use the Android app.'):'Tap Donxy to start · put the phone near the main speaker, face up'}</small>
   ${on?`<div class="nctl"><button class="nhold" data-hold="nreccancel" aria-label="Hold to discard the recording"><span><svg class="nhring" viewBox="0 0 54 54"><circle cx="27" cy="27" r="25"/></svg>${ic('close',18)}</span><em>Hold to discard</em></button>
     <button class="mid" data-act="${ps?'nrecresume':'nrecpause'}" aria-label="${ps?'Resume':'Pause'}"><span>${ps?'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" width="22" height="22"><rect x="6.5" y="5" width="4" height="14" rx="1.6" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.6" fill="currentColor"/></svg>'}</span><em>${ps?'Resume':'Pause'}</em></button>
     <button class="go" data-act="nrecstop" aria-label="Stop and make notes"><span><svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span><em>Make notes</em></button></div>`:''}
  </div>`}
const nElapsed=()=>NREC.rec?Math.round((NREC.acc+(NREC.paused?0:Date.now()-NREC.t0))/1000):0;
const nClock=s=>`${Math.floor(s/3600)?Math.floor(s/3600)+':':''}${String(Math.floor(s%3600/60)).padStart(Math.floor(s/3600)?2:1,'0')}:${String(s%60).padStart(2,'0')}`;
// A gentle downward expander: it learns the background level and turns down (never mutes) anything close to it.
const NFOCUS=`class F extends AudioWorkletProcessor{constructor(){super();this.env=0;this.floor=.003;this.g=1}
process(i,o){const a=i[0]&&i[0][0],b=o[0][0];if(!a){return true}
for(let k=0;k<a.length;k++){const x=Math.abs(a[k]);this.env+=(x-this.env)*(x>this.env?.02:.0006);
this.floor=this.env<this.floor?this.floor+(this.env-this.floor)*.002:this.floor*1.0000015;
const r=this.env/(this.floor+1e-6),t=r<1.8?.3:r<3.2?.3+(r-1.8)/1.4*.7:1;this.g+=(t-this.g)*(t>this.g?.01:.0004);b[k]=a[k]*this.g}
for(let c=1;c<o[0].length;c++)o[0][c].set(b);return true}}registerProcessor('nfocus',F)`;
function nMime(){for(const m of ['audio/mp4','audio/ogg;codecs=opus','audio/webm;codecs=opus','audio/webm'])if(window.MediaRecorder&&MediaRecorder.isTypeSupported(m))return m;return ''}
async function nStart(){
  if((NREC.kind==='class'||NREC.kind==='study')&&!NREC.course){toast('Pick the course first');return}
  if(!navigator.mediaDevices||!window.MediaRecorder){notify('Recording isn\'t available','Update your phone\'s browser, or type your notes instead.');return}
  try{NREC.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true,voiceIsolation:true,channelCount:1,sampleRate:48000}})}catch(e){notify('Microphone not allowed','Allow StudyFlow to use the microphone in your phone settings, then try again.');return}
  if(NREC.kind==='church'||NREC.kind==='other')NREC.course=($('#ntitle')?.value||'').trim()||(NREC.kind==='other'?'Event':'');
  NREC.id=Date.now();NREC.parts=[];NREC.acc=0;NREC.paused=false;NREC.t0=Date.now();NREC.started=0;NREC.stoppedN=0;NREC.done=false;
  try{NREC.lock=await navigator.wakeLock?.request('screen')}catch(e){}
  // Quiet or far voices: a gentle boost and a compressor even out the sound before it's saved, so soft speech is still clear.
  NREC.rstream=NREC.stream;
  try{const ac=new (window.AudioContext||window.webkitAudioContext)(),src=ac.createMediaStreamSource(NREC.stream),an=ac.createAnalyser();an.fftSize=64;
    // Main-speaker focus: keep the voice band (cut rumble, hum and hiss), lift speech clarity, and quietly turn down
    // sound that sits near the room's background level (passers-by, murmurs), so the main voice stands out.
    const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=100;hp.Q.value=.7;
    const hum=ac.createBiquadFilter();hum.type='notch';hum.frequency.value=50;hum.Q.value=8;
    const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=7200;lp.Q.value=.7;
    const pres=ac.createBiquadFilter();pres.type='peaking';pres.frequency.value=2600;pres.Q.value=1;pres.gain.value=3;
    const pre=ac.createGain();pre.gain.value=1.8;
    const comp=ac.createDynamicsCompressor();comp.threshold.value=-46;comp.knee.value=30;comp.ratio.value=8;comp.attack.value=.005;comp.release.value=.25;
    const post=ac.createGain();post.gain.value=1.6;const dest=ac.createMediaStreamDestination();
    let tail=lp;src.connect(hp);hp.connect(hum);hum.connect(pres);pres.connect(lp);
    try{await ac.audioWorklet.addModule(URL.createObjectURL(new Blob([NFOCUS],{type:'application/javascript'})));const fx=new AudioWorkletNode(ac,'nfocus');lp.connect(fx);tail=fx}catch(e){}
    tail.connect(pre);pre.connect(comp);comp.connect(post);post.connect(dest);post.connect(an);
    if(ac.state==='suspended')await ac.resume();NREC.rstream=dest.stream;NREC.an={ac,an}}catch(e){}
  nPiece();render();
  NREC.timer=setInterval(()=>{const t=$('#ntime');if(t)t.textContent=nClock(nElapsed());nBar();const pb=document.querySelector('.npill.rec b');if(pb)pb.textContent=nClock(nElapsed());const lv=$('#nlevel'),orb=$('#norb');if(NREC.an&&!NREC.paused){const a=new Uint8Array(NREC.an.an.frequencyBinCount);NREC.an.an.getByteFrequencyData(a);
    const avg=a.reduce((x,y)=>x+y,0)/a.length/140;NREC.lv=(NREC.lv||0)*.6+Math.min(1,avg)*.4;if(orb)orb.style.setProperty('--lv',NREC.lv.toFixed(3));
    if(lv)[...lv.children].forEach((b,i)=>{b.style.transform=`scaleY(${.12+Math.min(1,(a[(i*3)%a.length]||0)/160)})`})}else if(orb)orb.style.setProperty('--lv','0')},90)}
// One recorder per 20-minute piece; each piece is saved as soon as it ends.
function nPiece(){const mime=nMime(),r=new MediaRecorder(NREC.rstream||NREC.stream,mime?{mimeType:mime,audioBitsPerSecond:64000}:{audioBitsPerSecond:64000}),bits=[],k=NREC.parts.length;
  r.ondataavailable=e=>{if(e.data&&e.data.size)bits.push(e.data)};
  // Every piece counts as finished when it stops, even if it's empty or the save fails, so "Make notes" never hangs.
  const id=NREC.id;NREC.started++;
  r.onstop=async()=>{try{if(bits.length){const b=new Blob(bits,{type:(r.mimeType||mime||'audio/mp4').split(';')[0]}),key='nrec-'+id+'-'+k;NMEM[key]=b;
      try{await slPut(key,b)}catch(e){try{await new Promise(z=>setTimeout(z,400));await slPut(key,b)}catch(_){}}if(NREC.id===id)NREC.parts[k]=key}}
    finally{if(NREC.id===id){NREC.stoppedN++;nMaybeFinish()}}};
  r.onerror=()=>{};
  r.start(10000);NREC.rec=r;clearTimeout(NREC.chunk);NREC.chunk=setTimeout(()=>{if(NREC.rec===r&&!NREC.paused){NREC.parts.length=k+1;r.stop();nPiece()}},NCHUNK)}
function nStop(save){const r=NREC.rec;if(!r)return;clearTimeout(NREC.chunk);clearInterval(NREC.timer);document.getElementById('nrecbar')?.remove();const dur=nElapsed();
  NREC.done=save;NREC.dur=dur;
  if(save)toast('Saving your recording…');
  try{if(r.state!=='inactive')r.stop();else nMaybeFinish()}catch(e){nMaybeFinish()}
  // Safety net: if the phone never hands over the last piece, make the note anyway from what was saved.
  if(save){const id=NREC.id;setTimeout(()=>{if(NREC.done&&NREC.id===id)nFinish()},8000)}
  NREC.stream&&NREC.stream.getTracks().forEach(t=>t.stop());try{NREC.an&&NREC.an.ac.close()}catch(e){}try{NREC.lock&&NREC.lock.release()}catch(e){}
  NREC.rec=null;NREC.an=null;if(!save){setTimeout(()=>NREC.parts.forEach(k=>k&&slDel(k)),800);st.nv={};render()}}
function nMaybeFinish(){if(NREC.done&&NREC.stoppedN>=NREC.started)nFinish()}
function nFinish(){if(!NREC.done)return;NREC.done=false;if(D.notes.some(n=>n.id===NREC.id))return;
  const x={id:NREC.id,kind:NREC.kind,course:NREC.course,at:NREC.id,dur:NREC.dur,parts:NREC.parts.filter(Boolean),status:'waiting',md:''};
  if(NREC.dur<20){x.parts.forEach(slDel);toast('That recording was too short');st.nv={};render();return}
  // Nothing came through from the microphone: still keep the note, and say why, instead of showing nothing.
  if(!x.parts.length){x.status='failed';x.error='The audio didn\'t save. This can happen if the phone locked, a call came in, or another app used the microphone. Keep StudyFlow open with the screen on while recording.'}
  D.notes.push(x);save();st.stage='app';st.tab='home';st.nv={id:x.id};render();view.scrollTop=0;
  if(x.parts.length){toast('Saved ✓ Donxy is writing your notes');notesMake()}}

// The writer: what it's for, a topic, quick sections, a formatting bar, smart lists, a live preview, autosave and Donxy tidy-up.
const NSECT={class:[['','Key points'],['','Definitions'],['','Formulas'],['','Examples'],['','Assignments'],['','Exam hints'],['','Questions']],
  study:[['','Key points'],['','Definitions'],['','Examples'],['','To revise'],['','Questions']],
  church:[['','Scriptures'],['','Key points'],['','How to apply it'],['','Announcements']],
  other:[['','Key points'],['','Action points'],['','Dates']]};
function notesWriter(){const x=st.nv.edit?D.notes.find(n=>n.id===st.nv.edit):null,dr=D.ndraft&&!x?D.ndraft:null;
  const md=x?(st.nv.md??x.md):dr?dr.md:'',topic=x?(x.topic||''):dr?dr.topic||'':'',pv=st.nv.pv,k=x?x.kind:NREC.kind;
  const words=(md.match(/\S+/g)||[]).length,ctx=x?nTitle(x):(k==='church'?(NREC.course||'Church'):k==='other'?(NREC.course||'Other'):(NREC.course||'Choose a course'));
  return `<div class="nwtop"><button class="ibtn" data-act="${x?'nview':'nrecback'}" data-id="${x?x.id:''}" aria-label="Back">${ic('back',18)}</button>
   <div style="flex:1;min-width:0"><b style="font-size:17px">${x?'Edit note':'New note'}</b><div class="mute nsaved"><span id="nsaved">${dr?'Draft saved':'Not saved yet'}</span> · <span id="nwc">${words} word${words===1?'':'s'}</span></div></div>
   <button class="nweye ${pv?'on':''}" data-npv="${pv?0:1}" aria-label="${pv?'Back to writing':'Preview'}">${pv?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'}</button>
   <button class="pill" style="padding:9px 18px" data-act="nsave">Save</button></div>
  <div class="nwpage in">
   <button class="nwctx" ${x?'disabled':'data-act="nwctx"'}><span>${NK[k][0]}</span>${esc(NK[k][1])} · ${esc(ctx)}${x?'':'<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>'}<em>${new Date(x?x.at:Date.now()).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}</em></button>
   <input id="ntopic" class="nwtitle" placeholder="Title" value="${esc(topic)}" autocomplete="off">
   ${pv?`<div class="nwprev notes">${md.trim()?fmt(nPrep(md)):'<p class="mute">Nothing to preview yet.</p>'}</div>`
   :`<div class="nwbar" role="toolbar"><button class="sec" data-act="nwsecs"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span>Section</span></button>${NTOOLS.map(([a,svg,t,hint])=>`<button data-nfmt="${a}" title="${hint}" aria-label="${t}: ${hint}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${svg}</svg><span>${t}</span></button>`).join('')}<button class="tidy" data-act="ntidy"><span>Tidy</span></button></div>
   <textarea id="ntext" class="ntext2" placeholder="Start writing…">${esc(md)}</textarea>`}
   ${st.nv.undo!=null?'<button class="nundo" data-act="nundo">↶ Undo tidy</button>':''}
  </div>`}
function nCtxSheet(){const k=NREC.kind;
  sheet(`<b style="font-size:18px">What is this note for?</b>
   <div class="chips wrapc" style="margin-top:12px">${Object.entries(NK).map(([kk,[e,l]])=>`<button class="chip ${k===kk?'on':''}" data-wkind="${kk}">${e} ${l}</button>`).join('')}</div>
   ${k==='class'||k==='study'?`<div class="mute" style="font-size:12.5px;margin:14px 0 6px;font-weight:700">Course</div><div class="chips wrapc">${D.subs.map(s2=>`<button class="chip ${NREC.course===s2?'on':''}" data-wcourse="${esc(s2)}">${esc(s2)}</button>`).join('')}</div>`
   :`<label class="fld" style="margin-top:14px"><span style="flex:1"><small>${k==='church'?'Church or service (optional)':'What is it for? (optional)'}</small><input id="nwctxt" value="${esc(NREC.course)}" placeholder="${k==='church'?'Sunday service':'Group meeting'}" style="width:100%;border:0;background:none;font-weight:600;font-size:15px;font-family:inherit;color:var(--ink);outline:none"></span></label><button class="pill full" style="margin-top:12px" data-act="nwctxok">Done</button>`}`)}
function nSecSheet(){const k=st.nv.edit?(D.notes.find(n=>n.id===st.nv.edit)||{}).kind||'class':NREC.kind;
  sheet(`<b style="font-size:18px">Add a section</b><p class="mute" style="font-size:13px;margin:4px 0 12px">A heading to keep your note organised.</p>
   <div class="nsecs">${(NSECT[k]||NSECT.class).map(([e,l])=>`<button data-nsec="${esc(l)}"><span>${e}</span>${l}</button>`).join('')}</div>`)}
// Formatting tools: line icons with a plain word, so they explain themselves.
const NTOOLS=[
 ['h','<path d="M6 5v14M18 5v14M6 12h12"/>','Heading','Make this line a section title'],
 ['b','<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>','Bold','Make words stand out'],
 ['ul','<circle cx="5" cy="7" r="1.2" fill="currentColor"/><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="5" cy="17" r="1.2" fill="currentColor"/><path d="M10 7h10M10 12h10M10 17h10"/>','Bullets','A list of points'],
 ['ol','<path d="M4 6h2v4M4 10h3M4 14.5c0-1 2.5-1 2.5 0S4 16 4 18h3M10 7h10M10 12h10M10 17h10"/>','Steps','A numbered list'],
 ['todo','<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 12l2.5 2.5 4.5-5"/>','To-do','Something to do, can go to your tasks'],
 ['key','<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>','Key point','A highlighted important point'],
 ['def','<path d="M4 19l4.5-12h1L14 19M6 15h6M16 11h4M16 15h4M16 19h4"/>','Term','A word and its meaning'],
 ['due','<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3"/>','Deadline','An assignment with a due date'],
];
// File name: "Database Systems - Normalisation - 6 Dec 2026" (course, topic, date), easy to find later.
function nFileName(x){const parts=[x.kind==='church'?(x.course||'Church service'):nTitle(x)];if(x.topic&&x.topic.toLowerCase()!==parts[0].toLowerCase())parts.push(x.topic);parts.push(fileDate(x.at));return safeName(parts.join(' - ')).slice(0,90)}
// The document starts with the title, then the course, day and time.
function nDocMd(x){const body=x.md.replace(/^#\s+.*\n+(\*[^\n]*\*\n+)?/,'');return `# ${x.topic||nTitle(x)}\n*${x.topic?nTitle(x)+' · ':''}${nWhen(x)}${x.dur?' · '+nDur(x.dur):''}*\n\n`+nPrep(body)}
const nPrep=md=>md.replace(/^(\s*)- \[ \] /gm,'$1- ☐ ').replace(/^(\s*)- \[x\] /gim,'$1- ☑ ');
function nDraft(){if(st.nv.edit)return;const t=$('#ntext'),tp=$('#ntopic');D.ndraft={md:t?t.value:(D.ndraft?.md||''),topic:tp?tp.value:(D.ndraft?.topic||''),at:Date.now()};save();
  const s=$('#nsaved');if(s)s.textContent='Saved '+t12(new Date().getHours()*60+new Date().getMinutes())}
function nCount(){const t=$('#ntext'),c=$('#nwc');if(!t||!c)return;const w=(t.value.match(/\S+/g)||[]).length;c.textContent=`${w} word${w===1?'':'s'}`}
function nCurMd(){const t=$('#ntext');if(t)return t.value;const x=st.nv.edit&&D.notes.find(n=>n.id===st.nv.edit);return st.nv.edit?(st.nv.md??x?.md??''):(D.ndraft?.md||'')}
// Put text at the cursor (or around the selection), then keep typing.
function nIns(before,after='',ph=''){const t=$('#ntext');if(!t)return;const a=t.selectionStart,b=t.selectionEnd,sel=t.value.slice(a,b)||ph;
  t.setRangeText(before+sel+after,a,b,'end');if(!t.value.slice(a,b+before.length).length){}const s=a+before.length;t.focus();t.setSelectionRange(s,s+sel.length);nCount();nDraft()}
function nLine(prefix){const t=$('#ntext');if(!t)return;const a=t.selectionStart,ls=t.value.lastIndexOf('\n',a-1)+1;
  const line=t.value.slice(ls,t.value.indexOf('\n',a)<0?t.value.length:t.value.indexOf('\n',a));
  if(line.startsWith(prefix)){t.setRangeText('',ls,ls+prefix.length,'end')}else{t.setRangeText(prefix,ls,ls,'end')}t.focus();nCount();nDraft()}
function nFmt(a){const t=$('#ntext');if(!t)return;
  // On an empty bullet line ("- "), replace it instead of starting another line.
  if(['key','def','due'].includes(a)){const p=t.selectionStart,ls=t.value.lastIndexOf('\n',p-1)+1;if(/^\s*-\s?$/.test(t.value.slice(ls,p))&&t.value.slice(p,p+1)!=='-'){t.setRangeText('',ls,p,'end')}}
  ({h:()=>nLine('## '),b:()=>nIns('**','**','bold text'),ul:()=>nLine('- '),ol:()=>nLine('1. '),todo:()=>nLine('- [ ] '),
    key:()=>nIns((t.selectionStart&&t.value[t.selectionStart-1]!=='\n'?'\n':'')+'> ★ **Key point:** ','','the main idea'),
    def:()=>nIns((t.selectionStart&&t.value[t.selectionStart-1]!=='\n'?'\n':'')+'- **','**: meaning','Term'),
    due:()=>nIns((t.selectionStart&&t.value[t.selectionStart-1]!=='\n'?'\n':'')+'- Due: ',' (due '+new Date(Date.now()+7*864e5).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+')','Assignment')})[a]?.()}
function nSection(l){const t=$('#ntext');if(!t){st.nv.pv=0;render();setTimeout(()=>nSection(l),30);return}
  const v=t.value,head='## '+l;if(v.includes(head+'\n')){const i=v.indexOf(head+'\n')+head.length+1;const e=v.indexOf('\n## ',i);const at=e<0?v.length:e;t.focus();t.setSelectionRange(at,at);toast(l+' is already there');return}
  const pre=v&&!v.endsWith('\n\n')?(v.endsWith('\n')?'\n':'\n\n'):'';t.value=v+pre+head+'\n- ';t.focus();t.setSelectionRange(t.value.length,t.value.length);t.scrollTop=t.scrollHeight;nCount();nDraft()}
// Tasks from a typed note: to-dos and deadline lines.
function nTyped(md){const out=[];md.split('\n').forEach(l=>{let m=l.match(/^\s*- \[ \] (.+)/);if(m)out.push({title:m[1].trim(),due:''});m=l.match(/^\s*- (?:📅|Due:) (.+?)(?: \(due ([^)]+)\))?\s*$/);if(m){let due='';if(m[2]){const d=new Date(m[2]+' '+new Date().getFullYear());if(!isNaN(d)){if(d<Date.now()-864e5)d.setFullYear(d.getFullYear()+1);due=d.toISOString().slice(0,10)}}out.push({title:m[1].trim(),due})}});return out}
async function nTidy(){const t=$('#ntext');const md=nCurMd().trim();if(md.split(/\s+/).length<15){toast('Write a little more first, then Donxy can tidy it');return}const b=$('[data-act=ntidy]');if(b){b.disabled=true;b.textContent='Tidying…'}
  try{const k=st.nv.edit?(D.notes.find(n=>n.id===st.nv.edit)||{}).kind:NREC.kind;
    const out=await nAsk([{text:md}],`You tidy a university student's own typed notes${k==='church'?' from a church service':''}. Keep ALL their content and meaning; fix spelling; organise under clear Markdown "## " headings (e.g. ${(NSECT[k]||NSECT.class).map(x=>x[1]).join(', ')}) with "- " bullets and **bold** key terms. Keep any "- [ ]" to-do lines and "-" deadline lines exactly. Do not add facts they didn't write. Reply with the notes only.`);
    const clean=out.replace(/^```(?:markdown)?\s*|```$/g,'').trim();if(t){t.value=clean}else st.nv.md=clean;nDraft();st.nv.pv=1;st.nv.prevmd=md;if(t){}render();toast('Tidied. Tap Undo if you prefer the old version.',)
    st.nv.undo=md}catch(e){toast('Donxy couldn\'t tidy it right now');if(b){b.disabled=false;b.textContent='Tidy with Donxy'}}}
function noteView(x){const tasks=(x.tasks||[]).filter(t=>!t.added);
  return `<div class="row" style="gap:12px;margin-top:4px"><button class="ibtn" data-act="nlist" aria-label="Back">${ic('back',18)}</button><div style="min-width:0;flex:1"><b style="font-size:17px">${NK[x.kind][0]} ${esc(x.topic||nTitle(x))}</b><div class="mute" style="font-size:12px">${x.topic?esc(nTitle(x))+' · ':''}${nWhen(x)}${x.dur?' · '+nDur(x.dur):''}</div></div>
   ${x.status==='ready'?`<button class="pill soft" style="padding:8px 14px;font-size:13px;color:var(--violet)" data-act="nedit">Edit</button>`:''}</div>
  ${x.parts&&x.parts.length?`<div class="sltabs"><button class="${st.nv.tab!=='audio'?'on':''}" data-ntab="notes">Notes</button><button class="${st.nv.tab==='audio'?'on':''}" data-ntab="audio">Recording</button></div>`:''}
  ${st.nv.tab==='audio'?nAudio(x):x.status==='ready'?`
   ${tasks.length?`<div class="ntasks in"><b>${x.typed?`${tasks.length} thing${tasks.length>1?'s':''} to do from your note`:`Donxy heard ${tasks.length} assignment${tasks.length>1?'s':''} or test${tasks.length>1?'s':''}`}</b>${tasks.map((t,i)=>`<div class="ntask"><span>${esc(t.title)}<small>${t.due?'Due '+new Date(t.due+'T12:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}):'No date said'}</small></span><button class="pill sm" data-ntask="${i}">Add to tasks</button></div>`).join('')}</div>`:''}
   <button class="sldl" data-act="ndl"><span>${ic('dl',18)}</span><b>Download notes</b><small>PDF or Word</small></button>
   ${nListenCard(x)}
   <div class="card in notes" style="margin-top:12px;padding:16px 18px">${fmt(x.md)}</div>
   ${x.typed?'':`<p class="mute" style="font-size:12px;margin-top:10px">Written by Donxy from your recording. Check important dates with your lecturer.</p>`}
   <button class="pill soft full" style="margin-top:6px" data-act="nask">Ask Donxy about these notes</button>`
  :x.status==='failed'?`<div class="card in" style="margin-top:14px;padding:16px"><b>Donxy couldn't make these notes</b><div class="mute" style="font-size:13px">${esc(x.error||'Please try again.')}</div><button class="pill full" style="margin-top:10px" data-act="nretry">Try again</button></div>`
  :x.status==='empty'?`<div class="card in" style="margin-top:14px;padding:16px"><b>No lesson was heard</b><div class="mute" style="font-size:13px">The recording seems to be mostly silence or noise. Next time, put the phone closer to the speaker.</div><button class="pill soft full" style="margin-top:10px" data-act="nretry">Try again anyway</button></div>`
  :`<div class="card in nmaking" style="margin-top:14px;padding:18px"><div class="tdots ttspin"><i></i><i></i><i></i></div><b>${x.status==='making'?'Donxy is listening to your lesson…':navigator.onLine?'Waiting for Donxy…':'Saved. Waiting for internet'}</b><div class="mute" style="font-size:13px">${navigator.onLine?`Pulling out the key points, assignments and announcements${x.parts.length>1?` (part ${Math.min(x.done||0,x.parts.length)+ (x.status==='making'?1:0)} of ${x.parts.length})`:''}. You can leave this page.`:'Donxy will write your notes as soon as you\'re back online.'}</div></div>`}
  <button class="lnk" style="margin-top:14px;color:#D6334E" data-act="ndel">Delete this note</button>`}
function nAudio(x){if(!NA.urls||NA.id!==x.id){NA.id=x.id;NA.urls=null;Promise.all(x.parts.map(k=>slGet(k).catch(()=>null))).then(bs=>{NA.urls=bs.map(b=>b?URL.createObjectURL(b):null);render()});return `<div class="card in" style="margin-top:14px;padding:16px">Loading the recording…</div>`}
  return `<div class="naudio">${NA.urls.map((u,i)=>u?`<div class="card in" style="padding:12px 14px;margin-top:10px"><small class="mute" style="font-weight:800">${NA.urls.length>1?'Part '+(i+1):'Recording'}</small><audio controls preload="metadata" src="${u}" style="width:100%;margin-top:6px"></audio></div>`:`<div class="card in" style="padding:12px;margin-top:10px">Part ${i+1} isn't on this phone any more.</div>`).join('')}</div>`}
const NA={id:0,urls:null};

/* Donxy turns each recorded piece into notes, then joins the pieces into one set. */
function nPrompt(x,k,n){const when=nWhen(x),today=todayStr();
  const what=x.kind==='church'?'a church service or sermon':x.kind==='other'?`an event or activity${x.course&&x.course!=='Event'?` ("${x.course}")`:''}, such as a meeting, seminar, workshop, conference, interview or talk`:`a university ${x.kind==='study'?'study session':'lecture'} for the course "${x.course}"`;
  return `You are Donxy, a study assistant for university students in Ghana. Listen to this recording of ${what}, recorded ${when}.${n>1?` This is part ${k+1} of ${n}.`:''}
Write DETAILED, complete study notes the student can revise from without the recording. Do NOT transcribe word for word, but do NOT summarise briefly either: cover EVERYTHING that was taught, in the order it was taught.
Depth: explain every point in full sentences (what it is, why it matters, how it works), not just a few words. Keep every sub-topic, every definition, formula, step, list, example, story or illustration the speaker used, and any numbers, names and dates. Work through examples step by step as they were explained. Add short clarifying words where the speaker was unclear, without inventing facts. As a guide, aim for roughly 350 to 600 words for every 10 minutes of real teaching; long, rich lessons should give long notes.
${x.kind==='church'?`Use these Markdown headings, only when they have content:
## In short (2 or 3 sentences: the main message)
## Scriptures read (book chapter:verse, as said)
## Key points (each point explained fully, with the illustrations and stories used)
## How to apply it
## Announcements (events, dates, meetings)`:x.kind==='other'?`Use these Markdown headings, only when they have content:
## In short (2 or 3 sentences: what it was about)
## Key points (each point explained fully, in the order discussed)
## Decisions and action points (who will do what)
## Dates and deadlines (with the dates as said)
## Names, contacts and links mentioned
## Questions raised`:`Use these Markdown headings, only when they have content:
## In short (2 or 3 sentences: what the lesson was about)
## Key points (grouped under ### sub-topics in lesson order; explain each point fully in 2 to 5 sentences or detailed bullets)
## Definitions and formulas
## Examples given
## Assignments and deadlines (homework, projects, tests, quizzes, exams; with the due date as said)
## Announcements (venue or time changes, things to bring, reading)
## Exam hints (anything said like "this will come in the exam" or stressed many times)
## Questions asked in class`}
Focus on the MAIN speaker (the lecturer, teacher, preacher or person leading) and the questions they take and answer. Ignore side conversations, passers-by, students chatting near the phone, phone calls, music and traffic: never put those in the notes. Listen very carefully: the speaker may be far from the phone, speak softly or have a strong accent, and there may be background noise. Use the course topic to work out technical words and names correctly. Rules: accurate and specific; plain English; maths in Unicode (x², √, π), no LaTeX. If part of it is unclear, write "(unclear in the recording)". Ghanaian English and local words are fine: keep their meaning.
If there is no real speech (silence, music only, noise), reply only: NO_LESSON
At the very end add this block (use [] when there are none). Today is ${today}; turn words like "next Monday" into a date:
\`\`\`tasks
[{"title":"short task","due":"YYYY-MM-DD or empty"}]
\`\`\``}
async function nAsk(parts,sys,order){await dxSdk();let last=null;
  for(const name of (order||SL_MODELS)){if(DX_COOL[name]>Date.now())continue;
    try{const gc={temperature:0.2,maxOutputTokens:24000};if(!DX.noThink)gc.thinkingConfig={thinkingLevel:'LOW'};
      const t=(await DX.sdk.getGenerativeModel(DX.ai,{model:name,systemInstruction:sys,generationConfig:gc},{timeout:240000}).generateContent(parts)).response.text();if(t&&t.trim())return t.trim()}
    catch(e){last=e;if(/quota|429|resource_exhausted/i.test(String(e.message)))DX_COOL[name]=Date.now()+jitter(60000);if(!DX.noThink&&/thinking/i.test(String(e.message)))DX.noThink=true}}
  throw last||new Error('Donxy is very busy right now.')}
function nSplit(t){const m=t.match(/```tasks\s*([\s\S]*?)```/);let tasks=[];if(m){try{tasks=JSON.parse(m[1].trim())}catch(e){}}
  return {md:t.replace(/```tasks[\s\S]*?```/,'').trim(),tasks:(Array.isArray(tasks)?tasks:[]).map(x=>({title:String(x.title||'').slice(0,120),due:/^\d{4}-\d{2}-\d{2}$/.test(x.due||'')?x.due:''})).filter(x=>x.title)}}
let nBusy=false;
async function notesMake(){if(nBusy||!navigator.onLine)return;const x=D.notes.find(n=>n.status==='waiting'||n.status==='making');if(!x)return;nBusy=true;
  try{x.status='making';x.done=x.done||0;x.pieces=x.pieces||[];save();nRefresh();
    for(let k=x.done;k<x.parts.length;k++){const b=await slGet(x.parts[k]);if(!b)throw new Error('The recording isn\'t on this phone any more.');
      if(b.size>19e6)throw new Error('This part of the recording is too big to send.');
      const t=await nAsk([{inlineData:{data:await fileB64(b),mimeType:b.type||'audio/mp4'}},{text:'Write the notes for this recording.'}],nPrompt(x,k,x.parts.length));
      x.pieces[k]=t;x.done=k+1;save();nRefresh()}
    const real=x.pieces.filter(p=>!/^NO_LESSON\b/.test(p.trim()));
    if(!real.length){x.status='empty';save();nRefresh();return}
    let out=real.length===1?nSplit(real[0]):null;
    if(!out){const all=real.map(p=>nSplit(p));
      const merged=await nAsk([{text:all.map((p,i)=>`--- PART ${i+1} ---\n${p.md}`).join('\n\n')}],`You join notes written from parts of one ${x.kind==='church'?'church service':'lecture'} into ONE clean set of notes with the same Markdown headings. Keep ALL the detail: every explanation, example, definition, assignment, deadline, announcement and exam hint. Only remove exact repeats where parts overlap; never shorten or summarise. Keep the order of the lesson. Reply with the notes only.`);
      out={md:merged.replace(/```tasks[\s\S]*?```/,'').trim(),tasks:all.flatMap(p=>p.tasks).filter((t,i,a)=>a.findIndex(y=>y.title.toLowerCase()===t.title.toLowerCase())===i)}}
    x.md=`# ${nTitle(x)}\n*${nWhen(x)}${x.dur?' · '+nDur(x.dur):''}*\n\n`+out.md.replace(/^#\s+.*\n+/,'');x.tasks=out.tasks;x.status='ready';delete x.pieces;save();nRefresh();
    notify('Your notes are ready',nTitle(x)+(x.tasks.length?` · ${x.tasks.length} assignment${x.tasks.length>1?'s':''} found`:''));setTimeout(()=>rScan(x),1500)}
  catch(e){x.status='failed';x.error=(e&&e.message&&!/^\[/.test(e.message)?dxScrub(e.message):dxFriendly(e));save();nRefresh()}
  finally{nBusy=false;setTimeout(notesMake,1500)}}
// Deletes notes with their recordings and the reminders that came from them (tasks already added stay).
function nDelete(ids){ids=ids.map(Number);D.notes.filter(n=>ids.includes(n.id)).forEach(n=>(n.parts||[]).forEach(slDel));D.notes=D.notes.filter(n=>!ids.includes(n.id));
  D.rems=(D.rems||[]).filter(r=>!(ids.includes(r.nid)&&!r.tid));if(NSP.on&&ids.includes(NSP.id)){NSP.on=false;speechSynthesis.cancel()}save()}
function nRefresh(){if(st.nv&&!st.nv.rec&&!st.nv.write){const y=view.scrollTop;render();view.scrollTop=y}}
addEventListener('online',()=>setTimeout(notesMake,3000));setTimeout(()=>{D.notes.forEach(n=>{if(n.status==='making')n.status='waiting'});notesMake()},2500);
document.addEventListener('input',e=>{if(e.target.id==='ntitle'){NREC.course=e.target.value;document.querySelectorAll('[data-nevt]').forEach(b=>b.classList.toggle('on',b.dataset.nevt===e.target.value));return}
  if(e.target.id==='ntext'||e.target.id==='ntopic'){if(st.nv.edit&&e.target.id==='ntext')st.nv.md=e.target.value;clearTimeout(nDraft.t);nDraft.t=setTimeout(nDraft,500);if(e.target.id==='ntext')nCount();return}
  if(e.target.id==='nq'){st.nv.q=e.target.value;const p=e.target.selectionStart;render();const i=$('#nq');if(i){i.focus();i.setSelectionRange(p,p)}}});

function notesClick(d){
  if(d.note){if(st.nv&&st.nv.sel){const id=+d.note,k=st.nv.sel.indexOf(id);k<0?st.nv.sel.push(id):st.nv.sel.splice(k,1);render();return true}st.nv={id:+d.note};render();view.scrollTop=0;return true}
  if(d.nevt){NREC.course=d.nevt;const t=$('#ntitle');if(t)t.value=d.nevt;document.querySelectorAll('[data-nevt]').forEach(b=>b.classList.toggle('on',b.dataset.nevt===d.nevt));return true}
  if(d.nsec){closeSheet();setTimeout(()=>nSection(d.nsec),60);return true}
  if(d.wkind){nDraft();NREC.kind=d.wkind;if(d.wkind==='church'||d.wkind==='other')NREC.course='';else if(!D.subs.includes(NREC.course))NREC.course=nowClass()||'';render();nCtxSheet();return true}
  if(d.wcourse){NREC.course=d.wcourse;closeSheet();render();return true}
  if(d.nfmt){nFmt(d.nfmt);return true}
  if(d.npv!=null){const t=$('#ntext');if(t){if(st.nv.edit)st.nv.md=t.value;else nDraft()}st.nv.pv=d.npv==='1';render();return true}
  if((d.nkind||d.ncourse)&&st.nv.write){const t=$('#ntext');if(t&&st.nv.edit)st.nv.md=t.value;else if(t||$('#ntopic'))nDraft()}
  if(d.nkind){NREC.kind=d.nkind;if(d.nkind==='church'||d.nkind==='other')NREC.course='';else if(!D.subs.includes(NREC.course))NREC.course=nowClass()||'';render();return true}
  if(d.ncourse){NREC.course=d.ncourse;render();return true}
  if(d.ntab){st.nv.tab=d.ntab;render();return true}
  if(d.ntask!=null){const x=D.notes.find(n=>n.id===st.nv.id),t=x&&(x.tasks||[]).filter(t=>!t.added)[+d.ntask];if(!t)return true;
    D.tasks.push({id:Date.now(),title:t.title,sub:x.kind==='church'?'':x.course,due:t.due||todayStr(),done:false});t.added=true;save();toast('Added to your tasks');render();return true}
  if(d.ndlas){const x=D.notes.find(n=>n.id===st.nv.id);if(!x)return true;closeSheet();toast(d.ndlas==='pdf'?'Making your PDF…':'Making your Word file…');(d.ndlas==='pdf'?savePdf:saveDocx)(nDocMd(x),nTitle(x)+' notes',nFileName(x));return true}
  switch(d.act){
    case 'nbanx':D.nbanX=d.nbk||'new';save();render();return true;
    case 'notesopen':D.notesSeen=true;save();st.nv={};st.tab='home';st.stage='app';closeSheet();render();view.scrollTop=0;return true;
    case 'notesback':st.nv=null;render();return true;
    case 'nlist':st.nv={};NA.urls=null;render();view.scrollTop=0;return true;
    case 'nrec':case 'nrec2':D.notesSeen=true;save();closeSheet();NREC.kind='class';NREC.course=nowClass()||'';st.nv={rec:true};st.tab='home';st.stage='app';render();view.scrollTop=0;return true;
    case 'nwrite':NREC.kind='class';NREC.course=nowClass()||'';st.nv={write:true};render();return true;
    case 'nrecback':st.nv={};render();return true;
    case 'nrecmin':st.nv=null;st.tab='home';render();nBar();view.scrollTop=0;toast('Still recording. Tap the bar to come back.');return true;
    case 'nrecopen':st.nv={rec:true};st.tab='home';st.stage='app';render();nBar();view.scrollTop=0;return true;
    case 'nrecstart':nStart();return true;
    case 'nrecpause':if(NREC.rec&&NREC.rec.state==='recording'){NREC.rec.pause();NREC.acc+=Date.now()-NREC.t0;NREC.paused=true;render()}return true;
    case 'nrecresume':if(NREC.rec&&NREC.rec.state==='paused'){NREC.rec.resume();NREC.t0=Date.now();NREC.paused=false;render()}return true;
    case 'nrecstop':if(NREC.rec)nStop(true);else{st.nv={};render()}return true;
    case 'nreccancel':return true;
    case 'nsave':{const t=nCurMd().trim(),topic=($('#ntopic')?.value||'').trim();if(!t){toast('Type something first');return true}
      const md=(topic&&!t.startsWith('# ')?'# '+topic+'\n\n':'')+t;
      if(st.nv.edit){const x=D.notes.find(n=>n.id===st.nv.edit);if(x){x.md=t;x.topic=topic;if(x.typed)x.tasks=nTyped(t).map(o=>({...o,added:(x.tasks||[]).some(y=>y.title===o.title&&y.added)}));save();st.nv={id:x.id};toast('Saved');render();rScan(x)}return true}
      if((NREC.kind==='class'||NREC.kind==='study')&&!NREC.course){nDraft();nCtxSheet();toast('Choose the course first');return true}
      const x={id:Date.now(),kind:NREC.kind,course:NREC.course,topic,at:Date.now(),parts:[],status:'ready',typed:true,md:t,tasks:nTyped(t)};D.notes.push(x);D.ndraft=null;save();st.nv={id:x.id};toast('Note saved');render();rScan(x);return true}
    case 'ntidy':nTidy();return true;
    case 'nwctx':nDraft();nCtxSheet();return true;
    case 'nwsecs':nSecSheet();return true;
    case 'nwctxok':NREC.course=($('#nwctxt')?.value||'').trim();closeSheet();render();return true;
    case 'nundo':if(st.nv.undo!=null){const t=$('#ntext');if(t)t.value=st.nv.undo;else st.nv.md=st.nv.undo;if(!st.nv.edit){D.ndraft={...(D.ndraft||{}),md:st.nv.undo};save()}st.nv.undo=null;st.nv.pv=0;render()}return true;
    case 'nedit':st.nv={write:true,edit:st.nv.id};render();return true;
    case 'nview':st.nv={id:+d.id};render();return true;
    case 'nretry':{const x=D.notes.find(n=>n.id===st.nv.id);if(x){x.status='waiting';x.error='';x.done=0;x.pieces=[];save();render();notesMake()}return true}
    case 'ndl':sheet(`<b class="shtt">Download your notes</b><div class="sldlc"><button data-ndlas="pdf"><span>${ic('doc',20)}</span><b>PDF</b><small>Best for reading and printing</small></button><button data-ndlas="docx"><span>${ic('doc',20)}</span><b>Word</b><small>Edit it and add your own notes</small></button></div>`);return true;
    case 'nask':{const x=D.notes.find(n=>n.id===st.nv.id);if(x){st.nv=null;go('donxy');dxAsk(`Here are my notes from ${nTitle(x)} (${nWhen(x)}):\n\n${x.md.slice(0,6000)}\n\nExplain the hardest idea in these notes more simply, then ask me 3 quick questions to check I understood.`)}return true}
    case 'ndel':{const x=D.notes.find(n=>n.id===st.nv.id);if(x&&confirm('Delete this note'+(x.parts.length?' and its recording':'')+'?')){nDelete([x.id]);st.nv={};render();toast('Note deleted')}return true}
    case 'nselx':st.nv={...st.nv,sel:null};render();return true;
    case 'nselall':{const all=D.notes.map(n=>n.id);st.nv.sel=st.nv.sel.length===all.length?[]:all;render();return true}
    case 'nseldel':{const n=st.nv.sel.length;if(n&&confirm(`Delete ${n} note${n>1?'s':''}${n>1?' and their recordings':''}? This can't be undone.`)){nDelete(st.nv.sel);st.nv={};render();toast(`${n} note${n>1?'s':''} deleted`)}return true}}
  return false}
if(DBG)Object.assign(window,{notesMake,nSplit,NREC});

/* The listening sphere: thousands of glowing points on a turning globe, with ribbons of light that flow
   across it and swell with the voice (like a living, breathing orb). Drawn on a canvas, about 60 frames a second. */
// The recorder follows the app's light or dark look.
const nDark=()=>!!document.getElementById('screen')?.classList.contains('dk')||D.mode==='neon';
const NSPH={pts:null,t:0,raf:0,lv:0,live:0,sparks:[],last:0};
function nSphereInit(){const N=2300,g=Math.PI*(3-Math.sqrt(5)),p=[];
  for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=g*i,px=Math.cos(a)*r,pz=Math.sin(a)*r;p.push([px,y,pz,Math.random(),Math.asin(y),Math.atan2(pz,px)])}NSPH.pts=p}
// Colour along the ribbons: aqua → periwinkle → orchid, blended smoothly.
const NPAL=[[111,231,255],[132,150,255],[178,128,255],[236,140,232]],NPAL_L=[[20,150,215],[70,95,235],[125,70,225],[205,60,170]];
function nPal(u){const P=NSPH.lt?NPAL_L:NPAL;u=((u%1)+1)%1*(P.length-1);const i=Math.floor(u),f=u-i,a=P[i],b=P[Math.min(i+1,P.length-1)];return [a[0]+(b[0]-a[0])*f|0,a[1]+(b[1]-a[1])*f|0,a[2]+(b[2]-a[2])*f|0]}
function nSphereLoop(now){NSPH.raf=requestAnimationFrame(nSphereLoop);const c=document.getElementById('nsph');if(!c)return;
  if(!NSPH.pts)nSphereInit();const dpr=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;if(!W)return;
  if(c.width!==Math.round(W*dpr)){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr)}
  const dt=Math.min(.05,((now||0)-(NSPH.last||now||0))/1000)||.016;NSPH.last=now;
  const x=c.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
  const LT=NSPH.lt=!c.closest('.nstage')?.classList.contains('dark'),ADD=LT?'source-over':'lighter';
  // Eased voice level (quick to rise, slow to fall) and an eased "live" amount, so nothing ever jumps.
  const live=!!NREC.rec&&!NREC.paused,tl=live?Math.min(1,(NREC.lv||0)*1.25):0;
  NSPH.lv+=(tl-NSPH.lv)*(tl>NSPH.lv?.28:.06);NSPH.live+=((live?1:0)-NSPH.live)*.05;const lv=NSPH.lv,L=NSPH.live;
  NSPH.t+=dt*(.35+L*.5+lv*.55);const t=NSPH.t,cx=W/2,cy=H/2;
  const breathe=1+Math.sin(t*1.3)*.012*(1-L)+lv*.055,R=Math.min(W,H)*.30*breathe;
  // 1. halo
  let g=x.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.7);g.addColorStop(0,LT?`rgba(140,120,255,${.16+lv*.14})`:`rgba(120,110,255,${.10+lv*.12})`);g.addColorStop(.55,LT?`rgba(170,150,255,${.10+lv*.10})`:`rgba(80,70,220,${.07+lv*.10})`);g.addColorStop(1,LT?'rgba(200,190,255,0)':'rgba(40,30,160,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  // 2. orbit ring with a travelling comet (behind half drawn first, dimmer)
  const oa=t*.55,tilt=.32,orx=R*1.42,ory=R*1.42*tilt,rot=-.38;
  const orbit=(a)=>{const ex=Math.cos(a)*orx,ey=Math.sin(a)*ory;return [cx+ex*Math.cos(rot)-ey*Math.sin(rot),cy+ex*Math.sin(rot)+ey*Math.cos(rot),Math.sin(a)]};
  x.lineWidth=.8;x.strokeStyle=LT?`rgba(110,90,220,${.18+L*.10})`:`rgba(170,175,255,${.10+L*.08})`;x.beginPath();for(let k=0;k<=64;k++){const [ox,oy]=orbit(Math.PI+k/64*Math.PI);k?x.lineTo(ox,oy):x.moveTo(ox,oy)}x.stroke();
  x.globalCompositeOperation=ADD;
  // 3. particles
  const ry=t*.32,rx=.38+Math.sin(t*.17)*.12,cr=Math.cos(ry),sr=Math.sin(ry),cxr=Math.cos(rx),sxr=Math.sin(rx);
  for(const [px,py,pz,k,lat,lon] of NSPH.pts){
    const b1=Math.sin(lat*3.1+Math.sin(lon*2+t*.8)*1.35+t*.6),b2=Math.sin(lon*3-lat*2.1-t*.5+Math.cos(lat*4+t*.9)*.8);
    const rib=Math.pow(Math.max(0,b1),9)+Math.pow(Math.max(0,b2),11);
    const wob=1+.022*Math.sin(lat*6+t*1.6+k*3)+rib*(.04+lv*.09)+lv*.018*Math.sin(k*40+t*5);
    const X=px*wob,Y=py*wob,Z=pz*wob,X1=X*cr+Z*sr,Z1=-X*sr+Z*cr,Y1=Y*cxr-Z1*sxr,Z2=Y*sxr+Z1*cxr;
    const f=2.8/(2.8+Z2),sx=cx+X1*R*f,sy=cy+Y1*R*f,depth=(1-Z2)/2;
    if(rib>.18){const [r0,g0,b0]=nPal((lon/6.283)+t*.04+(b2>b1?.45:0)),a=Math.min(1,(.18+rib*.9)*(.35+depth*.75)),sz=(.55+depth*.9+rib*1.1)*f;
      x.fillStyle=`rgba(${r0},${g0},${b0},${LT?Math.min(1,a*1.15):a})`;x.beginPath();x.arc(sx,sy,sz*.6,0,6.283);x.fill()}
    else{const a=(.04+depth*.26)*(.75+L*.25)*(LT?1.5:1),sz=(.5+depth*.8)*f;x.fillStyle=LT?`rgba(${90+depth*30|0},${80+depth*20|0},${210+depth*30|0},${a})`:`rgba(${125+depth*50|0},${135+depth*45|0},255,${a})`;x.fillRect(sx-sz/2,sy-sz/2,sz,sz)}}
  // 4. sparks: little motes that lift off the surface while someone is speaking
  if(live&&Math.random()<lv*.5){const a=Math.random()*6.283,s=R*(1+Math.random()*.05);NSPH.sparks.push({x:cx+Math.cos(a)*s,y:cy+Math.sin(a)*s,vx:Math.cos(a)*(8+lv*14),vy:Math.sin(a)*(8+lv*14)-3,l:1,c:nPal(Math.random())})}
  NSPH.sparks=NSPH.sparks.filter(p=>(p.l-=dt*1.1)>0);for(const p of NSPH.sparks){p.x+=p.vx*dt;p.y+=p.vy*dt;x.fillStyle=`rgba(${p.c[0]},${p.c[1]},${p.c[2]},${p.l*.7})`;x.beginPath();x.arc(p.x,p.y,.7+p.l*.8,0,6.283);x.fill()}
  // 5. voice ring: a fine, glowing line that ripples with the voice
  if(L>.02){for(const [w,ph,al] of [[1.4,0,.9],[1,2.1,.45]]){x.lineWidth=w;const gr=x.createLinearGradient(cx-R,cy-R,cx+R,cy+R);gr.addColorStop(0,`rgba(111,231,255,${al*L})`);gr.addColorStop(.5,`rgba(160,140,255,${al*L})`);gr.addColorStop(1,`rgba(236,140,232,${al*L})`);x.strokeStyle=gr;x.beginPath();
    for(let k=0;k<=180;k++){const a=k/180*6.283,amp=R*(.006+lv*.045)*(Math.sin(a*5+t*2.4+ph)*.55+Math.sin(a*9-t*3.1+ph)*.3+Math.sin(a*14+t*4.2)*.15),rr=R*1.2+amp;const px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr;k?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.stroke()}}
  // 6. front half of the orbit and its comet
  x.lineWidth=.9;x.strokeStyle=LT?`rgba(110,90,220,${.28+L*.14})`:`rgba(190,195,255,${.16+L*.12})`;x.beginPath();for(let k=0;k<=64;k++){const [ox,oy]=orbit(k/64*Math.PI);k?x.lineTo(ox,oy):x.moveTo(ox,oy)}x.stroke();
  for(let k=0;k<26;k++){const [ox,oy,z]=orbit(oa-k*.035),al=(1-k/26)*(z>0?1:.35)*(.55+L*.45);x.fillStyle=LT?`rgba(${k<3?120:150},${k<3?70:120},${k<3?230:240},${al})`:`rgba(${k<3?255:200},${k<3?255:215},255,${al})`;x.beginPath();x.arc(ox,oy,(k<1?2.2:1.6)*(1-k/30),0,6.283);x.fill()}
  x.globalCompositeOperation='source-over';
  const o=document.getElementById('norb');if(o)o.style.setProperty('--lv',lv.toFixed(3))}
if(!NSPH.raf)nSphereLoop();

// Smart lists: Enter continues "- ", "1. " and "- [ ] "; Enter on an empty item ends the list.
document.addEventListener('keydown',e=>{const t=e.target;if(t.id!=='ntext'||e.key!=='Enter'||e.shiftKey)return;
  const a=t.selectionStart,ls=t.value.lastIndexOf('\n',a-1)+1,line=t.value.slice(ls,a);
  const m=line.match(/^(\s*)(- \[ \] |- 📅 |- Due: |- |\* |(\d+)\. |> )/);if(!m)return;e.preventDefault();
  if(line.trim()===m[2].trim()){t.setRangeText('',ls,a,'end');nDraft();return}
  const next=m[3]?`${m[1]}${+m[3]+1}. `:(m[2]==='- 📅 '||m[2]==='- Due: ')?m[1]+'- ':m[2]==='> '?'':m[1]+m[2];t.setRangeText('\n'+next,a,t.selectionEnd,'end');nCount()});

/* ===================== Listen to your notes =====================
   Donxy reads the notes aloud with the phone's own voice: works offline, free, and nothing is uploaded.
   Headings are announced, bullets become sentences, and the student can pause, skip sections and change the speed. */
const NSP={id:0,parts:[],i:0,on:false,rate:1};
function nSpeechParts(md){const out=[];let h='Introduction';
  md.split('\n').forEach(l=>{let t=l.trim();if(!t||/^\*[^*].*\*$/.test(t))return;
    const m=t.match(/^#{1,4}\s+(.*)/);if(m){h=m[1].replace(/[*_`]/g,'').replace(/\s*\(.*?\)\s*$/,'');out.push({h,t:h+'.'});return}
    t=t.replace(/^>\s*/,'').replace(/^\s*(-|\*|•)\s+\[ \]\s*/,'To do: ').replace(/^\s*(-|\*|•)\s+/,'').replace(/^\d+[.)]\s+/,'').replace(/(?:📅|Due:)\s*/,'Deadline: ').replace(/★\s*/,'')
      .replace(/\*\*(.+?)\*\*/g,'$1').replace(/[*_`#]/g,'').replace(/\s*:\s*$/,'.').replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu,'').trim();
    if(!t)return;if(!/[.!?:]$/.test(t))t+='.';
    t.split(/(?<=[.!?])\s+(?=[A-Z0-9“"(])/).forEach(sn=>sn.trim()&&out.push({h,t:sn.trim()}))});return out}
function nListenCard(x){if(!('speechSynthesis' in window)||!x.md)return '';const on=NSP.id===x.id&&NSP.on,words=(x.md.match(/\S+/g)||[]).length,mins=Math.max(1,Math.round(words/150/NSP.rate));
  const pr=NSP.id===x.id&&NSP.parts.length?Math.round(NSP.i/NSP.parts.length*100):0,sec=NSP.id===x.id?NSP.parts[NSP.i]?.h:'';
  return `<div class="nlisten in ${on?'on':''}"><button class="nlp" data-act="nplay" aria-label="${on?'Pause':'Listen'}">${on?'<svg viewBox="0 0 24 24" width="22" height="22"><rect x="6.5" y="5" width="4" height="14" rx="1.6" fill="currentColor"/><rect x="13.5" y="5" width="4" height="14" rx="1.6" fill="currentColor"/></svg>':'<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>'}</button>
   <div class="nlt"><b>${on?'Donxy is reading…':pr?'Paused':'Listen to these notes'}</b><small id="nlinfo">${sec?esc(sec):`About ${mins} min · read aloud by Donxy`}</small><div class="nlbar"><i id="nlprog" style="width:${pr}%"></i></div></div>
   <div class="nlctl"><button data-act="nskip" data-d="-1" aria-label="Previous section">⏮</button><button data-act="nskip" data-d="1" aria-label="Next section">⏭</button><button class="nlr" data-act="nrate">${NSP.rate}×</button></div></div>`}
function nVoice(){const v=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));return v.find(v=>/en-GH|en-NG|en-GB/i.test(v.lang)&&/natural|premium|enhanced|google/i.test(v.name))||v.find(v=>/natural|premium|enhanced|samantha|daniel|google uk/i.test(v.name))||v.find(v=>/en-GB/i.test(v.lang))||v[0]}
function nSay(){if(!NSP.on)return;const p=NSP.parts[NSP.i];if(!p){NSP.on=false;NSP.i=0;nRefresh();toast('Finished reading your notes');return}
  const u=new SpeechSynthesisUtterance(p.t);u.rate=NSP.rate*0.98;u.pitch=1;const v=nVoice();if(v)u.voice=v;u.lang=v?.lang||'en-GB';
  const isH=NSP.i===0||NSP.parts[NSP.i-1].h!==p.h;u.onend=()=>{if(!NSP.on)return;NSP.i++;nTick();setTimeout(nSay,isH?450:120)};u.onerror=()=>{if(NSP.on){NSP.i++;setTimeout(nSay,50)}};
  speechSynthesis.speak(u)}
function nTick(){const b=$('#nlprog'),i=$('#nlinfo');if(b)b.style.width=Math.round(NSP.i/Math.max(1,NSP.parts.length)*100)+'%';if(i&&NSP.parts[NSP.i])i.textContent=NSP.parts[NSP.i].h}
function nPlay(x){if(NSP.id!==x.id){speechSynthesis.cancel();NSP.id=x.id;NSP.parts=nSpeechParts(x.md);NSP.i=0}
  if(NSP.on){NSP.on=false;speechSynthesis.cancel()}else{NSP.on=true;speechSynthesis.cancel();setTimeout(nSay,60)}nRefresh()}
function nSkip(dir){if(!NSP.parts.length)return;const h=NSP.parts[NSP.i]?.h;let i=NSP.i;
  if(dir>0){while(i<NSP.parts.length&&NSP.parts[i].h===h)i++}else{while(i>0&&NSP.parts[i-1].h===h)i--;if(i===NSP.i||NSP.i-i<2){i=Math.max(0,i-1);const h2=NSP.parts[i]?.h;while(i>0&&NSP.parts[i-1].h===h2)i--}}
  NSP.i=Math.min(i,NSP.parts.length-1);nTick();if(NSP.on){speechSynthesis.cancel();setTimeout(nSay,80)}}
function nListenClick(d){const x=st.nv&&D.notes.find(n=>n.id===st.nv.id);if(!x)return false;
  if(d.act==='nplay'){nPlay(x);return true}
  if(d.act==='nskip'){if(NSP.id!==x.id){NSP.id=x.id;NSP.parts=nSpeechParts(x.md);NSP.i=0}nSkip(+d.d);return true}
  if(d.act==='nrate'){const r=[0.8,1,1.25,1.5],k=(r.indexOf(NSP.rate)+1)%r.length;NSP.rate=r[k];if(NSP.on){speechSynthesis.cancel();setTimeout(nSay,80)}nRefresh();return true}
  return false}
// Stop reading when leaving the note.
setInterval(()=>{if(NSP.on&&!(st.nv&&st.nv.id===NSP.id&&!st.nv.write)){NSP.on=false;speechSynthesis.cancel()}},800);

/* While recording, students can leave the recorder and use StudyFlow: a small floating bar shows the time,
   lets them pause, and opens the recorder again with one tap. */
function nBar(){const b0=document.getElementById('nrecbar');const show=NREC.rec&&!(st.nv&&st.nv.rec);
  if(!show){b0?.remove();return}
  const who=NREC.kind==='church'?(NREC.course||'Church service'):(NREC.course||NK[NREC.kind][1]);
  const html=`<span class="nrb-grip" aria-hidden="true"><i></i><i></i></span><button class="nrb-main" data-act="nrecopen"><span class="nrb-dot ${NREC.paused?'p':''}"></span><span class="nrb-t"><b>${NREC.paused?'Paused':'Recording'} · ${nClock(nElapsed())}</b><small>${esc(who)}</small></span></button><button class="nrb-btn" data-act="${NREC.paused?'nrecresume':'nrecpause'}" aria-label="${NREC.paused?'Resume':'Pause'}">${NREC.paused?'▶':'❚❚'}</button><button class="nrb-btn go" data-act="nrecstop" aria-label="Stop and make notes">✓</button>`;
  if(b0){b0.innerHTML=html;return}const b=document.createElement('div');b.id='nrecbar';b.innerHTML=html;document.body.appendChild(b);nBarDrag(b)}
// Drag the bar up or down so it never covers what the student is doing. Where it was left is remembered.
function nBarDrag(b){const lim=()=>{const h=innerHeight;return [-(h-260),0]};
  const put=y=>{const [lo,hi]=lim();y=Math.max(lo,Math.min(hi,y));b.style.setProperty('--y',y+'px');return y};
  let y=put(+(localStorage.getItem('sf-nbar-y')||0)),start=0,from=0,moved=false,id=null;
  b.addEventListener('pointerdown',e=>{id=e.pointerId;start=e.clientY;from=y;moved=false;b.classList.add('drag')});
  b.addEventListener('pointermove',e=>{if(id!==e.pointerId)return;const d=e.clientY-start;if(!moved&&Math.abs(d)>6){moved=true;try{b.setPointerCapture(id)}catch(_){}}if(moved){y=put(from+d);e.preventDefault()}});
  const end=e=>{if(id!==e.pointerId)return;id=null;b.classList.remove('drag');if(moved){localStorage.setItem('sf-nbar-y',String(Math.round(y)));b.dataset.dragged='1';setTimeout(()=>delete b.dataset.dragged,250)}};
  b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);
  // A drag must not count as a tap on the bar's buttons.
  b.addEventListener('click',e=>{if(b.dataset.dragged){e.stopPropagation();e.preventDefault()}},true);
  addEventListener('resize',()=>{y=put(y)})}

/* ===================== Long press =====================
   Hold a note, slide file or task for half a second to see what you can do with it: open, rename, download,
   select several, mark done, or delete. */
const LP={t:0,el:null,x:0,y:0,fired:0};
document.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-lp]');if(!el)return;LP.el=el;LP.x=e.clientX;LP.y=e.clientY;clearTimeout(LP.t);
  el.classList.add('lping');LP.t=setTimeout(()=>{LP.fired=Date.now();el.classList.remove('lping');try{navigator.vibrate?.(18)}catch(_){}lpMenu(el.dataset.lp,+el.dataset.lpid)},480)},{passive:true});
const lpStop=()=>{clearTimeout(LP.t);LP.el?.classList.remove('lping');LP.el=null};
document.addEventListener('pointermove',e=>{if(LP.el&&Math.hypot(e.clientX-LP.x,e.clientY-LP.y)>10)lpStop()},{passive:true});
['pointerup','pointercancel','scroll'].forEach(k=>document.addEventListener(k,lpStop,{passive:true,capture:true}));
document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-lp]'))e.preventDefault()});
// The tap that ends a long press must not also open the item.
document.addEventListener('click',e=>{if(Date.now()-LP.fired<700&&e.target.closest('[data-lp]')){e.stopPropagation();e.preventDefault()}},true);
function lpMenu(kind,id){const row=(act,ic2,label,extra='')=>`<button class="lpa ${extra}" data-act="${act}" data-lpid="${id}" data-lpk="${kind}"><span>${ic2}</span>${label}</button>`;
  if(kind==='note'){const x=D.notes.find(n=>n.id===id);if(!x)return;
    sheet(`<div class="lpm"><div class="lph"><span>${NK[x.kind][0]}</span><div><b>${esc(x.topic||nTitle(x))}</b><small>${x.topic?esc(nTitle(x))+' · ':''}${nWhen(x)}</small></div></div>
     ${row('lpopen','','Open')}${x.status==='ready'?row('lprename','','Rename')+row('lpdl','','Download PDF'):''}${row('lpsel','','Select several')}${row('lpdel','','Delete note','danger')}</div>`)}
  else if(kind==='deck'){const x=D.decks.find(d=>d.id===id);if(!x)return;
    sheet(`<div class="lpm"><div class="lph"><span>${ic('doc',20)}</span><div><b>${esc(x.name)}</b><small>${esc(x.course)}</small></div></div>${row('lpopen','','Open')}${row('lpdel','','Delete slides and summary','danger')}</div>`)}
  else if(kind==='task'){const x=D.tasks.find(t=>t.id===id);if(!x)return;
    sheet(`<div class="lpm"><div class="lph"><span></span><div><b>${esc(x.title)}</b><small>${esc(x.sub||'')}${x.sub?' · ':''}due ${new Date(x.due+'T00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}</small></div></div>${row('lpdone',x.done?'↩️':'',x.done?'Mark as not done':'Mark as done')}${row('lpdel','','Delete task','danger')}</div>`)}}
function lpClick(d){if(!d.lpk)return false;const id=+d.lpid,k=d.lpk;
  switch(d.act){
    case 'lpopen':closeSheet();if(k==='note'){st.nv={id};st.tab='home'}else if(k==='deck'){st.sv={deck:id};st.tab='home'}render();view.scrollTop=0;return true;
    case 'lprename':{const x=D.notes.find(n=>n.id===id);closeSheet();const t=prompt('New title',x.topic||nTitle(x));if(t&&t.trim()){x.topic=t.trim();save();render();toast('Renamed')}return true}
    case 'lpdl':{const x=D.notes.find(n=>n.id===id);closeSheet();toast('Making your PDF…');savePdf(nDocMd(x),nTitle(x)+' notes',nFileName(x));return true}
    case 'lpsel':closeSheet();st.nv={sel:[id]};render();return true;
    case 'lpdone':{const x=D.tasks.find(t=>t.id===id);if(x){x.done=!x.done;save()}closeSheet();render();return true}
    case 'lpdel':{const b=document.querySelector('.lpa.danger');if(b&&!b.dataset.sure){b.dataset.sure=1;b.lastChild.textContent='Tap again to delete';b.classList.add('sure');return true}
      closeSheet();if(k==='note'){nDelete([id]);if(st.nv&&st.nv.id===id)st.nv={};toast('Note deleted')}
      else if(k==='deck'){D.decks=D.decks.filter(x=>x.id!==id);slDel(id);toast('Slides deleted')}
      else if(k==='task'){D.tasks=D.tasks.filter(x=>x.id!==id);D.rems=(D.rems||[]).filter(r=>r.tid!==id);toast('Task deleted')}save();render();return true}}
  return false}

/* Recovery: a recording saved on the phone that never became a note (the app closed, or Make notes got stuck) is found
   the next time StudyFlow opens, and Donxy writes the notes from it. */
let nRecovered=false;
async function nRecover(){if(nRecovered||st.stage!=='app')return;nRecovered=true;try{
  const keys=(await slKeys()).filter(k=>/^nrec-\d+-\d+$/.test(k)),used=new Set(D.notes.flatMap(n=>n.parts||[])),groups={};
  keys.filter(k=>!used.has(k)).forEach(k=>{const id=+k.split('-')[1];if(NREC.rec&&id===NREC.id)return;(groups[id]=groups[id]||[]).push(k)});
  const ids=Object.keys(groups).map(Number).filter(id=>!D.notes.some(n=>n.id===id));if(!ids.length)return;
  for(const id of ids){const parts=groups[id].sort((a,b)=>+a.split('-')[2]-+b.split('-')[2]);let bytes=0;for(const p of parts){try{bytes+=(await slGet(p))?.size||0}catch(e){}}
    D.notes.push({id,kind:'class',course:nowClassAt(new Date(id))||'Recovered recording',at:id,dur:Math.round(bytes*8/64000),parts,status:'waiting',md:'',recovered:true})}
  save();render();toast(ids.length>1?`Found ${ids.length} recordings that weren't turned into notes. Donxy is writing them now.`:'Found a recording that wasn\'t turned into notes. Donxy is writing them now.');notesMake()}catch(e){}}
function nowClassAt(d){try{const day=(d.getDay()+6)%7,m=d.getHours()*60+d.getMinutes();const c=D.classes.find(c=>c.d===day&&m>=toM(c.s)-15&&m<=toM(c.e)+10);return c?c.sub:''}catch(e){return ''}}
const nRecT=setInterval(()=>{if(nRecovered)clearInterval(nRecT);else nRecover()},8000);

/* Discarding a recording needs a deliberate press-and-hold (1.5 seconds, with a ring filling up), so a class can't be
   thrown away by an accidental tap. A quick tap just explains what to do. */
const NHOLD={t:0,el:null};
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-hold]');if(!b)return;NHOLD.el=b;b.classList.add('holding');try{navigator.vibrate?.(10)}catch(_){}
  NHOLD.t=setTimeout(()=>{b.classList.remove('holding');NHOLD.el=null;try{navigator.vibrate?.([30,40,30])}catch(_){}if(b.dataset.hold==='nreccancel'&&NREC.rec){nStop(false);toast('Recording discarded')}},1500)});
const nHoldEnd=e=>{const b=NHOLD.el;if(!b)return;clearTimeout(NHOLD.t);b.classList.remove('holding');NHOLD.el=null;if(e.type==='pointerup')toast('Press and hold to discard this recording')};
['pointerup','pointercancel','pointerleave'].forEach(k=>document.addEventListener(k,nHoldEnd,true));

/* SOLVE: offline, step-by-step answers. SHS students get it as the centre button; university students open it from
   Donxy ("Solve offline"), and Donxy uses it by itself for calculations when the phone is offline.
   The engine (solve-engine.js, with vendor/math.js) loads on first use and is saved for offline by the service worker. */
const SLV={loading:null,kb:null};
function slvLoad(){if(window.SFSolve&&SLV.kb)return Promise.resolve();if(SLV.loading)return SLV.loading;
  const add=src=>new Promise((ok,no)=>{if(src.startsWith('solve-engine')&&window.SFSolve)return ok();const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error(src));document.head.appendChild(s)});
  const kb=fetch('solve-notes.json?v=v192').then(r=>r.json()).then(j=>{SLV.kb=j.notes||[]}).catch(()=>{SLV.kb=SLV.kb||[]});
  SLV.loading=(window.math?Promise.resolve():add('vendor/math.js?v=15.3.0')).then(()=>add('solve-engine.js?v=v192')).then(()=>kb).catch(e=>{SLV.loading=null;throw e});return SLV.loading}
// The GES syllabus name for a student's subject ("Integrated Science" → "General Science")
function slvSylName(c){const S=SHS_SYL&&SHS_SYL.subjects;if(!S)return c;const k=String(c).toLowerCase();
  for(const [n,v] of Object.entries(S))if(n.toLowerCase()===k||(v.aka||[]).some(a=>a.toLowerCase()===k))return n;return c}
const slvOpts=()=>({syllabus:SHS_SYL,kb:SLV.kb||[],subs:(D.subs||[]).map(slvSylName)});
// Maths and chemistry text: powers as superscripts, √ for sqrt, subscripts for bases and formulas, Ω for ohm.
function slvFmt(s,chem){s=esc(String(s==null?'':s));
  if(chem)s=s.replace(/(^|[^A-Za-z0-9)])(\d*)((?:[A-Z][a-z]?\d*|\([A-Za-z0-9]+\)\d*){1,8})(?![a-z])/g,(all,pre,co,f)=>pre+co+(/\d/.test(f)?f.replace(/([A-Za-z)])(\d+)/g,'$1<sub>$2</sub>'):f));
  return s.replace(/sqrt\(/g,'√(').replace(/\^\(([^()]{1,16})\)/g,'<sup>$1</sup>').replace(/\^(-?[\d.]+|[a-zA-Zθλ]\b|n|∞)/g,'<sup>$1</sup>')
    .replace(/_(\d+)/g,'<sub>$1</sub>').replace(/\bohms?\b/g,'Ω').replace(/ \* /g,' × ').replace(/\n/g,'<br>')}
// The student's own subjects. Senior High: their programme's subjects, each with its calculators, or its GES syllabus
// topics when it has none (English, Government, …); subjects with neither are listed as coming later.
// University: calculators grouped by subject (their courses don't map to SHS subjects), with every key group.
function slvSubjects(){
  if(!isSHS())return {list:SFSolve.subjects().map(g=>({name:g,tools:SFSolve.tools.filter(t=>t.subject===g),ex:g==='Mathematics'?SFSolve.examples.slice(0,6):[],keys:null,topics:null})),later:[]};
  const subs=(D.subs&&D.subs.length?D.subs:SHS_CORE),list=[],later=[];
  subs.forEach(n=>{const f=SFSolve.forSubject(n),tp=sylTopics(n);if((f&&f.tools.length)||(tp&&tp.length))list.push({name:n,tools:f?f.tools:[],ex:f?f.ex:[],keys:f?f.keys:[],topics:tp&&tp.length?tp:null});else later.push(n)});
  if(!list.length)list.push({name:'Mathematics',tools:SFSolve.forSubject('Core Mathematics').tools,ex:SFSolve.forSubject('Core Mathematics').ex,keys:SFSolve.forSubject('Core Mathematics').keys,topics:null});
  return {list,later}}
// A key's spoken name keeps its visible text when that has letters (x², sin⁻¹), so voice control can find it.
const slvSay=(l,say)=>!say||say.toLowerCase()===l.toLowerCase()?l:/[a-z]/i.test(l)?`${l}, ${say}`:say;
const slvChem=(q,sub)=>/chemistry|integrated science|general science/i.test(sub||'')&&/[A-Z][a-z]?\d|→|->|molar|balance/.test(q);
function slvResult(r){if(!r)return '';const you=r.q?`<p class="slv-you">You asked: “${esc(r.q)}”</p>`:'';
  if(!r.ok)return `<div class="slv-res card in" role="status">${you}<b>Not solved</b><p class="mute">${esc(r.msg||'')}</p></div>`;
  if(r.kind==='note'){const part=(x,top)=>`${top?'':`<h3 class="slv-h2">${esc(x.title)}</h3>`}<p class="slv-a">${esc(x.answer)}</p>
      ${x.focus?`<ul class="slv-pts slv-fx">${x.points.slice(0,x.focus).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>${x.points.length>x.focus?`<ul class="slv-pts">${x.points.slice(x.focus).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}`
        :(x.points||[]).length?`<ul class="slv-pts">${x.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}`;
    return `<article class="slv-res slv-wr card in" role="status">${you}<small class="slv-k">${esc(r.subject)}${r.year?` · SHS ${r.year}`:''}</small><h3>${esc(r.title)}${(r.more||[]).length?` and ${esc(r.more[0].title)}`:''}</h3>
    ${r.fact?`<div class="slv-ans slv-fact"><small>Answer</small><b>${esc(r.fact)}</b></div>`:''}${part(r,1)}${(r.more||[]).map(m=>`<hr class="slv-hr">${part(m,0)}`).join('')}
    ${(r.related||[]).length?`<div class="slv-rel"><small>Related</small>${r.related.map(x=>`<button class="chip" data-act="slvnote" data-s="${esc(x.s)}" data-t="${esc(x.t)}">${esc(x.t)}</button>`).join('')}</div>`:''}</article>`}
  if(r.kind==='topics'){const subs=[...new Set(r.topics.map(t=>t.subject))],men=r.related||[];
    return `<div class="slv-res card in" role="status">${you}<b>No written answer for this yet</b>
    ${r.topics.length?`<p class="mute" style="margin:6px 0 8px">It's in ${subs.map(esc).join(' and ')}, under:</p>
    <ul class="slv-pts">${r.topics.slice(0,3).map(t=>`<li>${esc(t.topic)} <span class="mute">(SHS ${t.year})</span></li>`).join('')}</ul>`:''}
    ${men.length?`<div class="slv-rel"><small>These answers mention it</small>${men.map(x=>`<button class="chip" data-act="slvnote" data-s="${esc(x.s)}" data-t="${esc(x.t)}">${esc(x.t)}</button>`).join('')}</div>`:''}
    <p class="mute" style="font-size:13px;margin:8px 0 0">${r.topics.length||men.length?'Try asking it another way, or open Topics to browse every answer.':'Try other words, e.g. "what is …" or "explain …", or open Topics to browse every answer.'}</p></div>`}
  const chem=r.subject==='Chemistry';
  return `<div class="slv-res card in" role="status">${you}<small class="slv-k">${esc(r.subject)} · ${esc(r.title)}</small>
    <ol class="slv-steps">${r.steps.map(s=>`<li><p>${slvFmt(s.t,chem)}</p>${s.m!==undefined?`<div class="mth">${slvFmt(s.m,chem)}</div>`:''}</li>`).join('')}</ol>
    <div class="slv-ans"><small>Answer</small><b>${slvFmt(r.answer,chem)}</b></div>
    ${(r.see||[]).length?`<div class="slv-rel"><small>Read about it</small>${r.see.map(x=>`<button class="chip" data-act="slvnote" data-s="${esc(x.s)}" data-t="${esc(x.t)}">${esc(x.t)}</button>`).join('')}</div>`:''}</div>`}
const SLV_GLYPH='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 13.2l2.6-1.1 3.1 6.9L13.6 5h7"/><path d="M14.8 10.4l4.4 5.4M19.2 10.4l-4.4 5.4"/></svg>';
const SLV_CALC='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01M8.5 19h.01M12 19h3.5"/></svg>';
// Calculators and topics open in a sheet, so the Solve page stays a question box.
function slvCalcSheet(){const {list}=slvSubjects(),seen=new Set();
  const groups=list.map(x=>({name:x.name,tools:x.tools.filter(t=>!seen.has(t.id)&&seen.add(t.id))})).filter(g=>g.tools.length);
  return `<b class="shtt">Calculators</b>${groups.map(g=>`<h3 class="slv-tph">${esc(g.name)}</h3><div class="set meset me2 slv-sl">${g.tools.map(x=>`<button data-act="slvtool" data-id="${x.id}"><span class="ml">${esc(x.name)}</span><span class="v"><span class="chev" aria-hidden="true">›</span></span></button>`).join('')}</div>`).join('')}`}
function slvToolSheet(t){const v=st.slvVals||{};
  return `<b class="shtt">${esc(t.name)}</b><button class="slv-up" data-act="slvback">‹ All calculators</button>
    <div class="slv-fields">${t.fields.map(f=>`<label class="slv-f"><span>${esc(f.label)}${f.unit?` <em>(${esc(f.unit)})</em>`:''}</span>${f.opts?`<select data-slvf="${f.k}">${f.opts.map(o=>`<option${(v[f.k]||f.opts[0])===o?' selected':''}>${esc(o)}</option>`).join('')}</select>`
      :`<input data-slvf="${f.k}" inputmode="${f.ph&&/[a-z]/i.test(f.ph)?'text':'decimal'}" value="${esc(v[f.k]||'')}" placeholder="${esc(f.ph||'')}" autocomplete="off">`}</label>`).join('')}</div>
    <button class="pill full" data-act="slvrun">Work it out</button><div id="slvCalcRes" aria-live="polite"></div>`}
const slvExtras=()=>[...new Set((SLV.kb||[]).map(e=>e.s))].filter(n=>!(SHS_SYL&&SHS_SYL.subjects&&SHS_SYL.subjects[n]));
function slvTopicSheet(){const {list,later}=slvSubjects(),withNotes=[...list.filter(x=>Object.keys(SFSolve.notesFor(slvSylName(x.name),slvOpts())).length),...slvExtras().map(n=>({name:n,extra:1}))];
  const cur=withNotes.find(x=>x.name===st.slvTsub);
  if(!cur)return `<b class="shtt">Topics</b><p class="mute slv-shs">Pick a subject to read its answers.</p>
    <div class="set meset me2 slv-sl">${withNotes.map(x=>`<button data-act="slvtsub" data-s="${esc(x.name)}"><span class="ml">${esc(x.name)}</span><span class="v"><span class="chev" aria-hidden="true">›</span></span></button>`).join('')}</div>
    ${later.length?`<p class="mute slv-tpn">Not in Solve yet: ${later.map(esc).join(', ')}.</p>`:''}`;
  const y=st.slvYr||shsYear(),sn=cur.extra?cur.name:slvSylName(cur.name),by=SFSolve.notesFor(sn,slvOpts()),v=cur.extra?null:sylFor(cur.name),tps=cur.extra?Object.keys(by):v?(v.y[String(y)]||[]):[];
  return `<b class="shtt">${esc(cur.name)}</b><button class="slv-up" data-act="slvtsub" data-s="">‹ All subjects</button>
  ${cur.extra?'':`<div class="lx-yr slv-yr" role="group" aria-label="Year">${[1,2,3].map(n=>`<button class="${y===n?'on':''}" data-act="slvyr" data-y="${n}" aria-pressed="${y===n}">SHS ${n}</button>`).join('')}</div>`}
  ${tps.map(tp=>{const ns=by[tp]||[];return `<h3 class="slv-tph">${esc(tp)}</h3>${ns.length?`<div class="set meset me2 slv-sl">${ns.map(n=>`<button data-act="slvnote" data-s="${esc(sn)}" data-t="${esc(n)}"><span class="ml">${esc(n)}</span><span class="v"><span class="chev" aria-hidden="true">›</span></span></button>`).join('')}</div>`:'<p class="mute slv-tpn">Written answer coming soon.</p>'}`}).join('')||'<p class="mute">No topics for this year yet.</p>'}`}
function solveScreen(){
  if(!window.SFSolve||!SLV.kb){slvLoad().then(()=>{if(st.tab==='solve')render()}).catch(()=>{if(st.tab==='solve'){st.slvErr=1;render()}});
    return `<div class="slv"><h1>Solve</h1><p class="mute">${st.slvErr?'Solve needs to download once. Connect to the internet and open it again; after that it works offline.':'Getting Solve ready…'}</p></div>`}
  if(!SHS_SYL)shsSyl().then(()=>{if(st.tab==='solve')render()});
  // Solve works out the subject from the question; the keypad, calculators and examples cover all the student's subjects
  const {list}=slvSubjects();
  const ids=list.some(x=>x.keys===null)?null:[...new Set(['basic',...list.flatMap(x=>x.keys||[])])];
  const pads=SFSolve.keypad(ids),pad=pads.find(g=>g.id===st.slvKg)||pads[0];
  const hasCalc=list.some(x=>x.tools.length),hasNotes=(SLV.kb||[]).length>0;
  const showPad=st.slvPad&&pads.length;
  const sums=[...new Set(list.flatMap(x=>x.ex.slice(0,1)))].slice(0,2),words=SFSolve.noteExamples(list.map(x=>slvSylName(x.name)),slvOpts(),2);
  const ex=[words[0],sums[0],words[1],sums[1]].filter(Boolean);
  return `<div class="slv">${!aiOK()?'':`<button class="ibtn slv-back" data-act="slvdx" aria-label="Back to Donxy">${ic('back',18)}</button>`}
  <h1>Solve</h1><p class="mute slv-sub">Ask about any subject. Get a real answer, even offline.</p>
  <div class="slv-pad card in">
    <div class="slv-qw"><label class="sr" for="slvq">Your question</label>
      <textarea id="slvq" rows="2" placeholder="Ask anything, or type a sum" autocomplete="off" autocapitalize="sentences" spellcheck="false">${esc(st.slvQ||'')}</textarea>
      <button class="slv-clr" data-act="slvclr" aria-label="Clear the question">${ic('close',15)}</button></div>
    ${showPad?`<div class="slv-kp"><div class="slv-kgs"><div class="slv-kg" role="tablist" aria-label="Key groups">${pads.map(g=>`<button class="${g===pad?'on':''}" data-act="slvkg" data-g="${g.id}" role="tab" aria-selected="${g===pad}">${g.name}</button>`).join('')}</div>
      <button class="slv-del" data-act="slvdel" aria-label="Delete">⌫</button></div>
    <div class="slv-keys" role="group" aria-label="${pad.name} keys">${pad.keys.map(([l,k,say])=>`<button class="slv-key${l.length>5?' w w2':l.length>3?' w':''}" data-act="slvkey" data-k="${esc(k)}" aria-label="${esc(slvSay(l,say))}">${l}</button>`).join('')}</div></div>`:''}
    <div class="slv-bar"><div class="slv-tgs">${pads.length?`<button class="slv-tg${showPad?' on':''}" data-act="slvpad" aria-pressed="${!!showPad}">${SLV_GLYPH}<span>Symbols</span></button>`:''}
      ${hasCalc?`<button class="slv-tg" data-act="slvcalc">${SLV_CALC}<span>Calculators</span></button>`:''}
      ${hasNotes?`<button class="slv-tg" data-act="slvtopics">${ic('book',18)}<span>Topics</span></button>`:''}</div>
      <button class="pill full slv-go" data-act="slvgo">Solve</button></div>
  </div>
  ${st.slvRes?slvResult(st.slvRes):ex.length?`<div class="slv-ex" aria-label="Try an example"><small>Try</small>${ex.map(q=>`<button data-act="slvex" data-q="${esc(q)}"><span>${slvFmt(q,/[A-Z][a-z]?\d|→|->/.test(q))}</span></button>`).join('')}</div>`:''}</div>`}
function slvAsk(q){q=(q||'').trim();st.slvQ=q;if(!q){toast('Type a question first');return}
  st.slvRes=SFSolve.ask(q,slvOpts());st.slvRes.q=q;render();
  requestAnimationFrame(()=>{const r=$('.slv-res');if(r)r.scrollIntoView({behavior:'smooth',block:'start'})})}
function slvClick(d){if(st.tab!=='solve'&&d.act!=='slvopen')return false;
  switch(d.act){
    case 'slvopen':go('solve');return true;
    case 'slvdx':go('donxy');return true;
    case 'slvgo':slvAsk($('#slvq')?.value);return true;
    case 'slvex':$('#slvq').value=d.q;st.slvCaret=d.q.length;slvAsk(d.q);return true;
    case 'slvkey':slvType(d.k);return true;
    case 'slvdel':slvType(null);return true;
    case 'slvclr':{const ta=$('#slvq');if(ta){ta.value='';st.slvQ='';st.slvCaret=0}if(st.slvRes){st.slvRes=null;render()}return true}
    case 'slvkg':st.slvKg=d.g;render();return true;

    case 'slvpad':st.slvPad=!st.slvPad;render();return true;
    case 'slvcalc':sheet(slvCalcSheet());return true;
    case 'slvtopics':st.slvYr=null;st.slvTsub=null;sheet(slvTopicSheet());return true;
    case 'slvtsub':st.slvTsub=d.s||null;st.slvYr=null;sheet(slvTopicSheet());return true;
    case 'slvyr':st.slvYr=+d.y;sheet(slvTopicSheet());return true;
    case 'slvnote':closeSheet();st.slvRes=SFSolve.openNote(d.s,d.t,slvOpts());render();requestAnimationFrame(()=>$('.slv-res')?.scrollIntoView({behavior:'smooth',block:'start'}));return true;
    case 'slvtool':{const t=SFSolve.tools.find(x=>x.id===d.id);if(!t)return true;st.slvTool=d.id;st.slvVals={};sheet(slvToolSheet(t));return true}
    case 'slvback':st.slvTool=null;sheet(slvCalcSheet());return true;
    case 'slvrun':{const v={};document.querySelectorAll('#sheetBody [data-slvf]').forEach(e=>v[e.dataset.slvf]=e.value.trim());st.slvVals=v;
      const out=$('#slvCalcRes');if(out){out.innerHTML=slvResult(SFSolve.runTool(st.slvTool,v));requestAnimationFrame(()=>out.scrollIntoView({behavior:'smooth',block:'nearest'}))}return true}
  }return false}
// Keypad: types at the caret without opening the phone's keyboard (and keeps it open if it already is). null = delete.
function slvType(k){const ta=$('#slvq');if(!ta)return;const on=document.activeElement===ta;
  let a=on?ta.selectionStart:(st.slvCaret??ta.value.length),b=on?ta.selectionEnd:a;a=Math.min(a,ta.value.length);b=Math.min(b,ta.value.length);
  if(k===null){if(a===b){if(!a)return;a=[...ta.value.slice(0,a)].slice(0,-1).join('').length}ta.value=ta.value.slice(0,a)+ta.value.slice(b);k=''}
  else{if(/^ /.test(k)&&/ $/.test(ta.value.slice(0,a)))k=k.slice(1);ta.value=ta.value.slice(0,a)+k+ta.value.slice(b)}
  const p=a+k.length;st.slvCaret=p;st.slvQ=ta.value;if(on)ta.setSelectionRange(p,p);ta.scrollTop=ta.scrollHeight}
document.addEventListener('mousedown',e=>{if(e.target.closest&&e.target.closest('.slv-keys button,.slv-del'))e.preventDefault()});
['keyup','click','focusout'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target&&e.target.id==='slvq')st.slvCaret=e.target.selectionStart}));
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&e.target&&e.target.id==='slvq'){e.preventDefault();slvAsk(e.target.value)}});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='slvq'){st.slvQ=e.target.value;st.slvCaret=e.target.selectionStart}});
// Donxy, offline: calculations get a worked answer straight away instead of waiting for the internet.
// Written as Donxy's usual text (numbered steps, bold answer) so it shows and saves like any other answer.
async function slvOffline(text){try{await slvLoad();const r=SFSolve.ask(text,slvOpts());if(!r.ok||r.kind==='topics')return null;
  const line=s=>String(s).replace(/\n/g,'; ').replace(/\bohms?\b/g,'Ω');
  if(r.kind==='note')return `**${r.title}** (from your offline notes)\n\n${r.answer}`+((r.points||[]).length?'\n\n'+r.points.map(p=>'- '+p).join('\n'):'');
  return `**${r.title}** (worked out offline)\n\n`+r.steps.map((s,i)=>`${i+1}. ${line(s.t)}${s.m!==undefined?': '+line(s.m):''}`).join('\n')+`\n\n**Answer:** ${line(r.answer)}`}catch(e){return null}}

/* ===================== Smart reminders from notes =====================
   When a note is saved (typed) or made (from a recording), Donxy reads it and finds anything that needs a reminder:
   deadlines, assignments, tests, quizzes, exams, presentations, meetings, events and programmes, things to bring or
   prepare, readings due before a date, and venue or time changes. Nobody is asked: reminders are set automatically.
   - Works offline: a quick on-phone reader finds dated items straight away; Donxy (online) adds anything it missed.
   - Everything is stored on the phone, so reminders keep working with no internet.
   - Deadlines, tests and exams also go into Tasks (Plan and "Due soon" on Home).
   - Reminders show as a full alert inside the app, and can be added to the phone's Calendar so they ring even when
     StudyFlow is closed (iPhone web apps cannot ring on their own). */
const RK={deadline:['','Deadline'],exam:['','Exam'],test:['','Test'],event:['','Event'],meeting:['','Meeting'],bring:['','Bring'],reading:['','Read before'],other:['','Reminder']};
const MON=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'],WDAY=['sun','mon','tue','wed','thu','fri','sat'];
const rIso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
// "13 Dec", "Dec 13th", "13/12", "2026-12-13", "Friday", "next Monday", "tomorrow", "today", "tonight"
function rDate(s,base){base=base||new Date();base=new Date(base.getFullYear(),base.getMonth(),base.getDate());s=s.toLowerCase();let m;
  if((m=s.match(/\b(20\d\d)-(\d\d)-(\d\d)\b/)))return m[0];
  const fix=d=>{if(d<base&&(base-d)>20*864e5)d.setFullYear(d.getFullYear()+1);return rIso(d)};
  if((m=s.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s*(?:of\s+)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/)))return fix(new Date(base.getFullYear(),MON.indexOf(m[2]),+m[1]));
  if((m=s.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b/)))return fix(new Date(base.getFullYear(),MON.indexOf(m[1]),+m[2]));
  if((m=s.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?\b/))&&+m[2]<=12)return fix(new Date(m[3]?(+m[3]<100?2000+ +m[3]:+m[3]):base.getFullYear(),+m[2]-1,+m[1]));
  if(/\btomorrow\b/.test(s))return rIso(new Date(base.getTime()+864e5));
  if(/\b(today|tonight|this evening)\b/.test(s))return rIso(base);
  if((m=s.match(/\b(next\s+)?(sun|mon|tue|wed|thu|fri|sat)[a-z]*\b/))){let k=(WDAY.indexOf(m[2])-base.getDay()+7)%7;if(k===0)k=7;if(m[1]&&k<7)k+=7;return rIso(new Date(base.getTime()+k*864e5))}
  if(/\bnext week\b/.test(s))return rIso(new Date(base.getTime()+7*864e5));
  return ''}
function rTime(s){const m=s.toLowerCase().match(/\b(\d{1,2})(?::|\.)?(\d{2})?\s*(am|pm)\b|\b([01]?\d|2[0-3]):([0-5]\d)\b/);if(!m)return '';
  if(m[3]){let h=+m[1]%12;if(m[3]==='pm')h+=12;return pad(h)+':'+(m[2]||'00')}return pad(+m[4])+':'+m[5]}
function rKind(s){s=s.toLowerCase();return /\bexam|mid-?sem|final paper\b/.test(s)?'exam':/\b(test|quiz|ia\b|interim)/.test(s)?'test':/\b(assignment|homework|project|submit|submission|due|deadline|essay|report|lab report|presentation)\b/.test(s)?'deadline'
  :/\b(meeting|rehearsal|practice|fellowship|prayer meeting|bible study|choir)\b/.test(s)?'meeting':/\b(bring|come with|carry)\b/.test(s)?'bring':/\b(read|reading|chapter)\b/.test(s)?'reading'
  :/\b(event|programme|program|service|crusade|conference|seminar|workshop|venue|moved to|changed to|outing|retreat|harvest|anniversary)\b/.test(s)?'event':''}
// Takes the date and time words off the end: "Group meeting tomorrow at 4pm" → "Group meeting".
function rClean(t){t=t.replace(/\s*\((?:due|by|on|before)[^)]*\)\s*$/i,'');const tail=/\s+(?:(?:is|are|will be|due|by|on|before|until|this|next|at|from|in|the)\s+)*(?:\d{1,2}(?:[:.]\d\d)?\s*(?:am|pm)|\d{1,2}:\d\d|(?:mon|tues|wednes|thurs|fri|satur|sun)day|tomorrow|today|tonight|this evening|next week|\d{1,2}(?:st|nd|rd|th)?(?:\s+of)?\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?|\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)\s*[,.;:]?$/i;
  for(let i=0;i<4&&tail.test(t);i++)t=t.replace(tail,'');return t.trim().replace(/[,:;.\-–]+$/,'')}
// The on-phone reader: any line with something to remember and a date.
function rLocal(md,at){const out=[];const base=new Date(at||Date.now());
  md.split('\n').forEach(l=>{const raw=l.replace(/[*_#>`]/g,'').replace(/^\s*(-\s*(\[ \]\s*)?|\d+\.\s*)/,'').replace(/^(?:📅|Due:)\s*/,'').trim();if(raw.length<4)return;
    const kind=rKind(raw)||(/📅|^\s*- Due:/.test(l)?'deadline':/^\s*- \[ \]/.test(l)?'other':'');if(!kind)return;
    const date=rDate(raw,base);if(!date)return;
    const title=rClean(raw)||raw;
    out.push({title:title.slice(0,90),date,time:rTime(raw),kind})});
  return out}
async function rDonxy(x){const today=todayStr(),written=todayStr(new Date(x.at));
  const t=await nAsk([{text:(x.topic?'# '+x.topic+'\n':'')+x.md}],`You read a university student's notes${x.kind==='church'?' from a church service':''} (course or title: "${nTitle(x)}"), written on ${written}. Today is ${today}.
List EVERYTHING the student should be reminded about later: assignments and deadlines, tests, quizzes, exams, presentations, meetings, rehearsals, events and programmes, things to bring or prepare, reading to do before a date, and venue or time changes.
Only include items with a date or day that can be worked out (turn "next Friday", "tomorrow", "in two weeks" into real dates from the date written). Skip past dates.
Reply with JSON only: [{"title":"short action, e.g. Submit the 3NF library schema","date":"YYYY-MM-DD","time":"HH:MM or empty","kind":"deadline|exam|test|event|meeting|bring|reading|other"}]. Reply [] if there is nothing.`,['gemini-3.1-flash-lite','gemini-3.5-flash-lite']);
  const j=t.replace(/^```(?:json)?\s*|```\s*$/g,'').trim();const a=JSON.parse(j.slice(j.indexOf('['),j.lastIndexOf(']')+1)||'[]');
  return (Array.isArray(a)?a:[]).filter(o=>o&&o.title&&/^\d{4}-\d\d-\d\d$/.test(o.date||'')).map(o=>({title:String(o.title).slice(0,90),date:o.date,time:/^\d\d:\d\d$/.test(o.time||'')?o.time:'',kind:RK[o.kind]?o.kind:'other'}))}
const rSame=(a,b)=>a.date===b.date&&(a.title.toLowerCase().slice(0,18)===b.title.toLowerCase().slice(0,18)||a.title.toLowerCase().includes(b.title.toLowerCase().slice(0,12))||b.title.toLowerCase().includes(a.title.toLowerCase().slice(0,12)));
// Saves what was found: deadlines, tests and exams become tasks; everything becomes a reminder.
function rApply(x,found){D.rems=D.rems||[];const today=todayStr();let added=0;
  found.filter(o=>o.date>=today).forEach(o=>{
    if(D.rems.some(r=>r.nid===x.id&&rSame(r,o)))return;
    const r={id:Date.now()+Math.floor(Math.random()*1e5),nid:x.id,title:o.title,date:o.date,time:o.time||'',kind:o.kind,sub:x.kind==='church'?'':x.course,done:false,fired:{}};
    if(['deadline','exam','test'].includes(o.kind)&&!D.tasks.some(t=>t.due===o.date&&rSame({title:t.title,date:t.due},o))){const tid=Date.now()+Math.floor(Math.random()*1e5);D.tasks.push({id:tid,title:o.title,sub:r.sub,due:o.date,done:false,type:o.kind==='deadline'?'assignment':o.kind,nid:x.id});r.tid=tid}
    D.rems.push(r);added++});
  (x.tasks||[]).forEach(t=>{if(D.tasks.some(y=>y.nid===x.id&&rSame({title:y.title,date:y.due},{title:t.title,date:t.due||y.due})))t.added=true});
  x.remScanned=x.md.length;save();return added}
async function rScan(x,quiet){if(!x||!x.md)return;const before=(D.rems||[]).length;
  rApply(x,rLocal(x.md,x.at));
  // Only ask Donxy when the note mentions something time-related, and never while Donxy is busy answering students.
  const timely=/\b(due|deadline|submit|exam|test|quiz|assignment|homework|project|presentation|meeting|rehearsal|bring|read|event|programme|program|venue|tomorrow|next|week|monday|tuesday|wednesday|thursday|friday|saturday|sunday|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i.test(x.md);
  if(navigator.onLine&&timely&&!DX_MODELS.some(m=>DX_COOL[m]>Date.now())){try{rApply(x,await rDonxy(x))}catch(e){}}
  const n=(D.rems||[]).length-before;
  if(n>0&&!quiet){render();rTold(x,n)}}
function rTold(x,n){const list=D.rems.filter(r=>r.nid===x.id&&!r.done).sort((a,b)=>a.date.localeCompare(b.date));
  sheet(`<div class="rtold"><span class="rbell"></span><b>Donxy set ${n} reminder${n>1?'s':''} from your note</b>
   <div class="rmlist">${list.map(r=>`<div class="rmitem"><span>${RK[r.kind][0]}</span><div><b>${esc(r.title)}</b><small>${rWhen(r)}</small></div></div>`).join('')}</div>
   <p class="mute" style="font-size:12.5px;margin:10px 0 12px">They're saved on your phone and work without internet. ${IOS?'Add them to Calendar too, so they ring even when StudyFlow is closed.':''}</p>
   ${IOS||!/android/i.test(navigator.userAgent)?`<button class="pill full" data-act="remics" data-nid="${x.id}">Add to Calendar (rings offline)</button>`:''}<button class="pill soft full" style="margin-top:8px" data-act="closesheet">Got it</button></div>`)}
function rWhen(r){const d=new Date(r.date+'T12:00'),n=daysLeft(r.date);return `${n===0?'Today':n===1?'Tomorrow':d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}${r.time?' · '+t12(toM(r.time)):''}${n>1?` · in ${n} days`:''}`}
// When each reminder should go off (date, minute of day, how urgent).
function rStages(r){const at=(k,m)=>({d:todayStr(new Date(new Date(r.date+'T12:00').getTime()-k*864e5)),m}),tm=r.time?toM(r.time):null;
  const s={deadline:[[2,1080],[1,1080],[0,420]],exam:[[7,1080],[3,1080],[1,1080],[0,390]],test:[[3,1080],[1,1080],[0,390]],meeting:[[1,1110],[0,tm!=null?Math.max(0,tm-60):420]],
    event:[[1,1110],[0,tm!=null?Math.max(0,tm-90):420]],bring:[[1,1170],[0,390]],reading:[[2,1110],[1,1110]],other:[[1,1110],[0,tm!=null?Math.max(0,tm-60):420]]}[r.kind]||[[1,1110],[0,420]];
  return s.map(([k,m],i)=>({...at(k,m),k,key:'s'+i,last:i===s.length-1}))}
function rLine(r,k){const w=k===0?(r.time?'today at '+t12(toM(r.time)):'today'):k===1?'tomorrow':`in ${k} days`;
  return {deadline:[`Due ${w}: ${r.title}`,k===0?'Finish and submit it today.':k===1?'Due tomorrow. Give it one last push tonight.':'Start now so you finish without stress.'],
    exam:[`Exam ${w}: ${r.title}`,k===0?'You\'ve prepared for this. Stay calm and do your best!':'Revise a little every day. Quiz me can help.'],
    test:[`Test ${w}: ${r.title}`,k===0?'Good luck! Read every question carefully.':'A quick revision session will make a big difference.'],
    meeting:[`${r.title}`,`Coming up ${w}.`],event:[`${r.title}`,`Happening ${w}.`],bring:[`Remember to bring: ${r.title}`,k===0?'Pack it before you leave.':'Put it by your bag tonight.'],
    reading:[`Read before ${w==='today'?'today':w}: ${r.title}`,'Reading ahead makes the class much easier.'],other:[`${r.title}`,`Coming up ${w}.`]}[r.kind]||[`${r.title}`,`Coming up ${w}.`]}
// In-app check: a full alert (not just a small toast) when a reminder is due, once per stage.
function rCheck(){if(st.stage!=='app'||!D.rems||!D.rems.length)return;const now=new Date(),ds=todayStr(),m=now.getHours()*60+now.getMinutes();
  for(const r of D.rems){if(r.done||r.date<ds)continue;if(r.tid&&D.tasks.find(t=>t.id===r.tid)?.done){r.done=true;continue}
    const due=rStages(r).filter(s=>!r.fired[s.key]&&(s.d<ds||(s.d===ds&&m>=s.m)));if(!due.length)continue;
    due.forEach(s=>r.fired[s.key]=1);save();const s=due[due.length-1],[t,b]=rLine(r,daysLeft(r.date));rAlert(r,t,b);return}}
function rAlert(r,t,b){notify(t,b);try{navigator.vibrate?.([200,100,200])}catch(e){}
  sheet(`<div class="ralert"><div class="rring"><span>${RK[r.kind][0]}</span></div><small>${RK[r.kind][1]} · ${rWhen(r)}</small><b>${esc(t.replace(/^\S+\s/,''))}</b><p class="mute">${esc(b)}</p>
   <div class="row" style="gap:8px;margin-top:14px">${r.tid?`<button class="pill soft" style="flex:1" data-act="remdone" data-rid="${r.id}">✓ Done</button>`:''}<button class="pill" style="flex:2" data-act="closesheet">OK, got it</button></div>
   ${r.nid&&D.notes.find(n=>n.id===r.nid)?`<button class="rlink" data-act="remnote" data-nid="${r.nid}">Open the note</button>`:''}</div>`)}
setInterval(rCheck,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(rCheck,1200)});setTimeout(rCheck,4000);
// Calendar events with alarms, for reminders (used by the full calendar export and by "Add to Calendar" after a scan).
function rIcsEvents(list,stamp){const L=[];list.filter(r=>!r.done&&r.date>=todayStr()).forEach(r=>{const ds=r.date.replace(/-/g,''),tm=r.time?toM(r.time):420,st0=ds+'T'+pad(Math.floor(tm/60))+pad(tm%60)+'00',en=ds+'T'+pad(Math.floor((tm+30)/60)%24)+pad((tm+30)%60)+'00';
  const [t,b]=rLine(r,0),cl=s=>s.replace(/[,;\n]/g,' ');L.push('BEGIN:VEVENT','UID:r'+r.id+'@studyflow','DTSTAMP:'+stamp,'DTSTART:'+st0,'DTEND:'+en,'SUMMARY:'+cl(RK[r.kind][0]+' '+r.title),'DESCRIPTION:'+cl(b+' (from your StudyFlow notes)'));
  rStages(r).forEach(s=>{const mins=Math.round((new Date(r.date+'T'+pad(Math.floor(tm/60))+':'+pad(tm%60))-new Date(s.d+'T'+pad(Math.floor(s.m/60))+':'+pad(s.m%60)))/60000);
    const tr=mins<=0?'PT0S':'-PT'+mins+'M';L.push('BEGIN:VALARM','ACTION:AUDIO','TRIGGER:'+tr,'END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+cl(rLine(r,daysLeft(r.date)-0)[0]),'TRIGGER:'+tr,'END:VALARM')});
  L.push('END:VEVENT')});return L}
function remIcs(nid){const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),list=(D.rems||[]).filter(r=>!nid||r.nid===nid);
  const txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//StudyFlow//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH',...rIcsEvents(list,stamp),'END:VCALENDAR'].join('\r\n');
  const blob=new Blob([txt],{type:'text/calendar'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='StudyFlow reminders.ics';document.body.appendChild(a);a.click();a.remove()}
function remClick(d){switch(d.act){
  case 'remics':remIcs(+d.nid||0);closeSheet();toast('Tap Add All in Calendar');return true;
  case 'remdone':{const r=D.rems.find(x=>x.id===+d.rid);if(r){r.done=true;const t=D.tasks.find(x=>x.id===r.tid);if(t)t.done=true;save()}closeSheet();render();toast('Nice work! Marked as done');return true}
  case 'remnote':closeSheet();st.nv={id:+d.nid};st.tab='home';render();return true}
  return false}
if(DBG)Object.assign(window,{dxLinks,dxWantsLinks,aiOK,canUse,isSHS,SHS_PROG,nRecoverNow:()=>{nRecovered=false;return nRecover()},slPut,festNow:typeof festNow!=='undefined'?festNow:null,rLocal,rDate,rScan,rCheck,rStages,remIcs,nFileName,nDocMd,applyLook:typeof applyLook!=='undefined'?applyLook:null,salahCheck});

/* ===================== Prayer reminders (Muslim students) =====================
   10 minutes before each of the five daily prayers (Accra times, updated every day): an alert in the app, and,
   with one tap, calendar alarms for the next 30 days so they ring even when StudyFlow is closed. */
const SALAH_LINE={fajr:'Time to wake and get ready for Fajr.',dhuhr:'Take a short break from your studies for Dhuhr.',asr:'Pause and get ready for Asr.',maghrib:'Get ready for Maghrib.',isha:'Get ready for Isha before you rest.'};
function salahOn(){return D.faith==='muslim'&&D.salahRem!==false}
function salahCheck(){if(st.stage!=='app'||!salahOn())return;const now=new Date(),m=now.getHours()*60+now.getMinutes(),ds=todayStr(),t=salahTimes(now);
  if(!D.salahFired||D.salahFired.d!==ds)D.salahFired={d:ds,n:[]};
  for(const [k,v] of Object.entries(t)){if(D.salahFired.n.includes(k))continue;
    if(m>=v-10&&m<v){D.salahFired.n.push(k);save();const left=v-m;
      notify(`${SALAH_N[k]} in ${left} minute${left===1?'':'s'}`,`${t12(v)} in Accra. ${SALAH_LINE[k]}`);try{navigator.vibrate?.([200,100,200])}catch(e){}
      sheet(`<div class="ralert"><div class="rring sal"><span></span></div><small>Prayer · ${t12(v)}</small><b>${SALAH_N[k]} in ${left} minute${left===1?'':'s'}</b><p class="mute">${SALAH_LINE[k]}</p>
       <button class="pill full" style="margin-top:14px" data-act="closesheet">OK</button>${IOS&&!D.salahIcs?'<button class="rlink" data-act="salics">Add prayer alarms to Calendar</button>':''}</div>`);return}
    if(m>=v)D.salahFired.n.push(k)}}
setInterval(salahCheck,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(salahCheck,1500)});setTimeout(salahCheck,5000);
function salahIcsEvents(stamp,days=30){const L=[];for(let i=0;i<days;i++){const d=new Date();d.setDate(d.getDate()+i);const t=salahTimes(d),ds=todayStr(d).replace(/-/g,'');
  for(const [k,v] of Object.entries(t)){const st0=ds+'T'+pad(Math.floor(v/60))+pad(v%60)+'00',e=v+15,en=ds+'T'+pad(Math.floor(e/60)%24)+pad(e%60)+'00';
    L.push('BEGIN:VEVENT','UID:salah-'+k+'-'+ds+'@studyflow','DTSTAMP:'+stamp,'DTSTART:'+st0,'DTEND:'+en,'SUMMARY:'+SALAH_N[k],'DESCRIPTION:'+SALAH_LINE[k]+' (StudyFlow · Accra times)',
      'BEGIN:VALARM','ACTION:AUDIO','TRIGGER:-PT10M','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+SALAH_N[k]+' in 10 minutes','TRIGGER:-PT10M','END:VALARM','END:VEVENT')}}return L}
function salahIcs(){const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');D.salahIcs=Date.now();save();
  const txt=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//StudyFlow//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH',...salahIcsEvents(stamp),'END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'}));a.download='StudyFlow prayer times.ics';document.body.appendChild(a);a.click();a.remove()}

const CAL0={
 "version": "2026-12-06",
 "note": "Ghana public holidays (type h) and special days (type s). Edit this file to update every StudyFlow app; est = date not yet announced. Festive looks in the app follow these names and dates.",
 "items": [
  {
   "date": "2026-12-24",
   "name": "Christmas Eve",
   "type": "s",
   "emoji": "",
   "msg": "Christmas Eve! Rest well tonight, and if you study, keep it light. Tomorrow is for joy and family."
  },
  {
   "date": "2026-12-25",
   "name": "Christmas Day",
   "type": "h",
   "emoji": "",
   "msg": "Merry Christmas from StudyFlow! Enjoy the day with family and friends. You've worked hard this year."
  },
  {
   "date": "2026-12-26",
   "name": "Boxing Day",
   "type": "h",
   "emoji": "",
   "msg": "Happy Boxing Day! Rest, recharge and enjoy the holiday. A short revision later keeps your streak alive."
  },
  {
   "date": "2026-12-31",
   "name": "New Year's Eve",
   "type": "s",
   "emoji": "",
   "msg": "Last day of the year! Look back at how far you've come. Next year, we go even further together."
  },
  {
   "date": "2027-01-01",
   "name": "New Year's Day",
   "type": "h",
   "emoji": "",
   "msg": "Happy New Year! New year, fresh start. Set one study goal today and StudyFlow will help you hit it."
  },
  {
   "date": "2027-01-07",
   "name": "Constitution Day",
   "type": "h",
   "emoji": "",
   "msg": "Happy Constitution Day, Ghana! Enjoy the holiday, and remember: your future is built one study session at a time."
  },
  {
   "date": "2027-02-08",
   "name": "Ramadan begins (expected)",
   "type": "s",
   "emoji": "",
   "msg": "Ramadan Mubarak to everyone fasting. May this month bring you peace, strength and focus.",
   "est": true
  },
  {
   "date": "2027-02-10",
   "name": "Ash Wednesday",
   "type": "s",
   "emoji": "",
   "msg": "Ash Wednesday: Lent begins today. A good season for focus, discipline and kindness."
  },
  {
   "date": "2027-02-14",
   "name": "Valentine's Day · National Chocolate Day",
   "type": "s",
   "emoji": "",
   "msg": "Happy Valentine's and National Chocolate Day! Share some love today, and show your books some love too."
  },
  {
   "date": "2027-03-06",
   "name": "Independence Day",
   "type": "h",
   "emoji": "",
   "msg": "Happy Independence Day, Ghana! Freedom and justice. Celebrate today, and keep building the Ghana of tomorrow with your education."
  },
  {
   "date": "2027-03-08",
   "name": "International Women's Day",
   "type": "s",
   "emoji": "",
   "msg": "Happy International Women's Day! To every woman chasing her dreams through education: we celebrate you."
  },
  {
   "date": "2027-03-09",
   "name": "Eid al-Fitr (expected)",
   "type": "h",
   "emoji": "",
   "msg": "Eid Mubarak! Wishing you and your family joy and blessings. Enjoy the celebration.",
   "est": true
  },
  {
   "date": "2027-03-21",
   "name": "Palm Sunday",
   "type": "s",
   "emoji": "",
   "msg": "Happy Palm Sunday! Holy Week begins. Take a calm, prayerful week."
  },
  {
   "date": "2027-03-26",
   "name": "Good Friday",
   "type": "h",
   "emoji": "",
   "msg": "A blessed Good Friday to all who observe it. Take time to reflect and rest today."
  },
  {
   "date": "2027-03-28",
   "name": "Easter Sunday",
   "type": "s",
   "emoji": "",
   "msg": "Happy Easter! Wishing you joy, hope and new beginnings."
  },
  {
   "date": "2027-03-29",
   "name": "Easter Monday",
   "type": "h",
   "emoji": "",
   "msg": "Happy Easter Monday! Enjoy the holiday. A short focus session later keeps your momentum going."
  },
  {
   "date": "2027-05-01",
   "name": "May Day (Workers' Day)",
   "type": "h",
   "emoji": "",
   "msg": "Happy May Day! Today we celebrate hard work, and you're putting in the work every day."
  },
  {
   "date": "2027-05-09",
   "name": "Mother's Day",
   "type": "s",
   "emoji": "",
   "msg": "Happy Mother's Day! Call or hug the women who raised you. They're proud of you."
  },
  {
   "date": "2027-05-16",
   "name": "Eid al-Adha (expected)",
   "type": "h",
   "emoji": "",
   "msg": "Eid al-Adha Mubarak! May your sacrifices be accepted and your days filled with blessings.",
   "est": true
  },
  {
   "date": "2027-05-25",
   "name": "African Union Day",
   "type": "s",
   "emoji": "",
   "msg": "Happy African Union Day! Proudly African. Your education is part of Africa's rise."
  },
  {
   "date": "2027-06-06",
   "name": "Islamic New Year (expected)",
   "type": "s",
   "emoji": "",
   "msg": "Happy Islamic New Year! Wishing you a blessed and successful year ahead.",
   "est": true
  },
  {
   "date": "2027-06-20",
   "name": "Father's Day",
   "type": "s",
   "emoji": "",
   "msg": "Happy Father's Day! Thank the men who believed in you. Make them proud this semester."
  },
  {
   "date": "2027-07-01",
   "name": "Republic Day",
   "type": "h",
   "emoji": "",
   "msg": "Happy Republic Day, Ghana! Enjoy the holiday and keep shining."
  },
  {
   "date": "2027-08-04",
   "name": "Founders' Day",
   "type": "h",
   "emoji": "",
   "msg": "Happy Founders' Day! We honour those who built Ghana. Today, you're building your own future."
  },
  {
   "date": "2027-08-12",
   "name": "International Youth Day",
   "type": "s",
   "emoji": "",
   "msg": "Happy International Youth Day! The future belongs to young people who learn. That's you."
  },
  {
   "date": "2027-08-15",
   "name": "Mawlid an-Nabi (expected)",
   "type": "s",
   "emoji": "",
   "msg": "Mawlid an-Nabi: a day to remember the Prophet's birth with peace and gratitude.",
   "est": true
  },
  {
   "date": "2027-09-21",
   "name": "Kwame Nkrumah Memorial Day",
   "type": "h",
   "emoji": "",
   "msg": "Kwame Nkrumah Memorial Day. “Forward ever, backward never.” Enjoy the holiday and keep moving forward."
  },
  {
   "date": "2027-10-05",
   "name": "World Teachers' Day",
   "type": "s",
   "emoji": "",
   "msg": "Happy World Teachers' Day! Thank a lecturer or teacher who made a difference for you."
  },
  {
   "date": "2027-10-10",
   "name": "World Mental Health Day",
   "type": "s",
   "emoji": "",
   "msg": "World Mental Health Day. Your mind matters more than any grade. Rest, talk to someone, and be kind to yourself."
  },
  {
   "date": "2027-12-03",
   "name": "Farmers' Day",
   "type": "h",
   "emoji": "",
   "msg": "Happy Farmers' Day! Thank you to the farmers who feed Ghana. Enjoy the holiday."
  },
  {
   "date": "2027-12-24",
   "name": "Christmas Eve",
   "type": "s",
   "emoji": "",
   "msg": "Christmas Eve! Rest well tonight. Tomorrow is for joy and family."
  },
  {
   "date": "2027-12-25",
   "name": "Christmas Day",
   "type": "h",
   "emoji": "",
   "msg": "Merry Christmas from StudyFlow! Enjoy the day with family and friends."
  },
  {
   "date": "2027-12-26",
   "name": "Boxing Day",
   "type": "h",
   "emoji": "",
   "msg": "Happy Boxing Day! Rest, recharge and enjoy the holiday."
  },
  {
   "date": "2027-12-31",
   "name": "New Year's Eve",
   "type": "s",
   "emoji": "",
   "msg": "Last day of the year! Look back at how far you've come. Next year, we go further."
  }
 ]
};
/* =====================================================================
   GHANA CALENDAR: public holidays and special days, with a greeting on the day.
   Built in (CAL0), then refreshed once a day from holidays.json on the StudyFlow site,
   so new dates (e.g. Eid, a moved holiday) reach every student without an app update.
   ===================================================================== */
function calItems(){const r=D.calR&&D.calR.items||[],m=new Map();[...CAL0.items,...r].forEach(x=>m.set(x.date+'|'+x.name.replace(/\s*\(expected\)/,''),x));
  // An announced date replaces its "expected" one.
  const out=[...m.values()];return out.filter(x=>!(x.est&&out.some(y=>!y.est&&y!==x&&y.name.replace(/\s*\(expected\)/,'')===x.name.replace(/\s*\(expected\)/,'')&&Math.abs(new Date(y.date)-new Date(x.date))<6*864e5))).sort((a,b)=>a.date.localeCompare(b.date))}
const calOn=ds=>calItems().filter(x=>x.date===ds);
async function calRefresh(){if(!navigator.onLine)return;const today=todayStr();if(D.calChecked===today)return;
  try{const r=await fetch('holidays.json?d='+today,{cache:'no-store'});if(!r.ok)return;const j=await r.json();if(Array.isArray(j.items)){D.calR={version:j.version,items:j.items};D.calChecked=today;save();if(st.tab==='plan'&&st.stage==='app'){const y=view.scrollTop;render();view.scrollTop=y}}}catch(e){}}
// On a holiday or special day: a friendly greeting when StudyFlow opens (once a day).
function calGreet(){if(st.stage!=='app'||!canUse())return;const ds=todayStr();if(!D.calG)D.calG={};const h=calOn(ds).filter(x=>!D.calG[ds+x.name]);
  h.forEach((x,i)=>setTimeout(()=>{notify(x.name,x.msg+(D.name?'':''));D.calG[ds+x.name]=1;save()},1200+i*4500));
  Object.keys(D.calG).forEach(k=>{if(k.slice(0,10)<ds.slice(0,8)+'01')delete D.calG[k]})}
setTimeout(()=>{calRefresh().finally(calGreet)},3000);addEventListener('online',()=>setTimeout(calRefresh,5000));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{calRefresh().finally(calGreet)},1500)});
/* Class prep reminders: engaging lines that change day to day. */
function prepMsg(sub,d){const L=[
  [`Tomorrow's ${sub} class is calling!`,`30 minutes on last week's lesson now, and you'll walk in ready to answer anything.`],
  [`Be the one with the answers`,`Revise last week's ${sub} lesson for 30 minutes before tomorrow's class.`],
  [`Quick prep, big confidence`,`Your ${sub} class is tomorrow. A 30-minute recap now makes it easy.`],
  [`Warm up for tomorrow's ${sub}`,`Go over last week's notes for 30 minutes. Your lecturer might just call on you!`],
  [`Walk in ready tomorrow`,`30 minutes of ${sub} revision tonight beats panic in class.`]];return L[((d||0)+sub.length)%L.length]}
/* While StudyFlow is open: a reminder when a study session or class prep starts. */
setInterval(()=>{if(st.stage!=='app'||document.hidden||!canUse())return;const now=new Date(),m=now.getHours()*60+now.getMinutes(),ds=todayStr();if(!D.remSeen||D.remSeen.d!==ds)D.remSeen={d:ds,k:[]};
  planDay(dIdx(now)).forEach(x=>{if(x.s===m&&!D.remSeen.k.includes(x.s)){D.remSeen.k.push(x.s);save();const [t,b]=x.p?prepMsg(x.sub,dIdx(now)):[`Time to study ${x.sub}`,`${x.m} min focus session, then a quick quiz.`];notify(t,b)}})},20000);
if(DBG)Object.assign(window,{planFresh,prepFor,classesOn,t12,dIdx,calItems,prepMsg});
if(DBG)Object.assign(window,{salahTimes,prayerBusy});

/* ===================== Festive looks =====================
   StudyFlow dresses up for the occasion, then goes back to normal by itself when it's over:
   Christmas (trees, gifts and snow; Donxy in a Santa hat), New Year (fireworks; party hat), Valentine's and
   Chocolate Day (hearts), Ghana's Independence, Republic and Founders' Days (red, gold and green; a Ghana flag),
   Easter (spring flowers) and Eid (crescent and lanterns). Dates for Easter and Eid come from holidays.json.
   Students can switch it off in Me. */
const FEST_DEF={
  christmas:{emo:[],snow:1,hat:'santa',hi:'Merry Christmas',tag:'Merry Christmas from StudyFlow'},
  newyear:{emo:[],spark:1,hat:'party',hi:'Happy New Year',tag:'Happy New Year from StudyFlow'},
  valentine:{emo:[],hat:'heart',hi:'Happy Valentine\'s Day',tag:'Happy Valentine\'s & Chocolate Day'},
  ghana:{emo:[],ribbon:1,hat:'flag',hi:'Happy Ghana day',tag:'Happy Ghana day'},
  easter:{emo:[],hat:'flower',hi:'Happy Easter',tag:'Happy Easter from StudyFlow'},
  palm:{emo:[],hat:'flower',hi:'Happy Palm Sunday',tag:'Happy Palm Sunday'},
  ramadan:{emo:[],hat:'moon',hi:'Ramadan Kareem',tag:'Ramadan Kareem from StudyFlow',soft:1},
  eid:{emo:[],spark:1,hat:'moon',hi:'Eid Mubarak',tag:'Eid Mubarak from StudyFlow'},
  hijri:{emo:[],hat:'moon',hi:'Happy Islamic New Year',tag:'Happy Islamic New Year'},
  mawlid:{emo:[],hat:'moon',hi:'Mawlid Mubarak',tag:'Mawlid an-Nabi Mubarak'},
  farmers:{emo:[],hat:'leaf',hi:'Happy Farmers\' Day',tag:'Happy Farmers\' Day, Ghana'},
  mothers:{emo:[],hat:'flower',hi:'Happy Mother\'s Day',tag:'Happy Mother\'s Day'},
  fathers:{emo:[],hat:'party',hi:'Happy Father\'s Day',tag:'Happy Father\'s Day'},
  womens:{emo:[],hat:'flower',hi:'Happy Women\'s Day',tag:'Happy International Women\'s Day'},
  teachers:{emo:[],hat:'party',hi:'Happy Teachers\' Day',tag:'Happy World Teachers\' Day'}};
// Which look today: fixed seasons, then the holidays file (so new dates arrive with every update of holidays.json).
// [name pattern, look, days before, days after]
const FEST_RULES=[[/Independence Day|Republic Day|Founders' Day|Kwame Nkrumah|Constitution Day|African Union/i,'ghana',0,0],[/Farmers' Day/i,'farmers',0,0],
  [/Eid al-(Fitr|Adha)/i,'eid',1,2],[/Islamic New Year/i,'hijri',0,1],[/Mawlid/i,'mawlid',0,0],[/Palm Sunday/i,'palm',0,0],[/Good Friday/i,'easter',0,3],
  [/Mother's Day/i,'mothers',0,0],[/Father's Day/i,'fathers',0,0],[/Women's Day/i,'womens',0,0],[/Teachers' Day/i,'teachers',0,0]];
// Preview any look with ?fest=christmas (or newyear, ramadan, eid, easter, ghana, farmers, ...). Only for that visit.
const FEST_PREVIEW=(()=>{try{const k=new URLSearchParams(location.search).get('fest');return k&&FEST_DEF[k]?k:''}catch(e){return ''}})();
function festNow(d0){if(FEST_PREVIEW&&!d0){const f={k:FEST_PREVIEW,...FEST_DEF[FEST_PREVIEW]};if(FEST_PREVIEW==='ghana'){f.hi='Happy Independence Day';f.tag='Happy Independence Day'}return f}
  if(typeof D!=='undefined'&&D&&D.festive===false)return null;const d=d0||new Date(),m=d.getMonth()+1,day=d.getDate(),iso=todayStr(d);
  const items=(typeof calItems==='function'?calItems():(typeof CAL0!=='undefined'?CAL0.items:[]))||[];
  const diff=x=>(new Date(iso+'T12:00')-new Date(x.date+'T12:00'))/864e5;
  if(m===12&&day>=18&&day<=26)return {k:'christmas',...FEST_DEF.christmas};
  if((m===12&&day>=30)||(m===1&&day<=2))return {k:'newyear',...FEST_DEF.newyear};
  if(m===2&&(day===13||day===14))return {k:'valentine',...FEST_DEF.valentine};
  for(const [re,k,b,a] of FEST_RULES){const x=items.find(x=>re.test(x.name)&&diff(x)>=-b&&diff(x)<=a);
    if(x){const f={k,...FEST_DEF[k]};if(k==='ghana'){const n=x.name.replace(/\s*\(.*\)/,'');f.hi='Happy '+n;f.tag='Happy '+n}return f}}
  // Ramadan: from the day it begins until the day before Eid al-Fitr.
  const r=items.find(x=>/Ramadan begins/i.test(x.name)&&diff(x)>=0&&diff(x)<=31),e=r&&items.find(x=>/Eid al-Fitr/i.test(x.name)&&x.date>r.date);
  if(r&&(!e||iso<e.date))return {k:'ramadan',...FEST_DEF.ramadan};
  return null}
// Accessories for Donxy's face (drawn in the same 64×64 space as the logo).
function festHat(k){return ({
  santa:'<g class="fx-hat"><g transform="translate(32 17.4) rotate(-4) scale(.74)">'+FXART.hatS+'</g></g>',
  party:'<g class="fx-hat"><path d="M24 17L34-6 44 17z" fill="#FFC64D"/><path d="M27 10l12-4M25.5 14l16-5M30 3l7-2" stroke="#E64FB0" stroke-width="2.4" stroke-linecap="round"/><circle cx="34" cy="-6" r="3.5" fill="#6FE7FF"/></g>',
  heart:'<g class="fx-hat"><path d="M32 13s-9-5.5-9-11a4.6 4.6 0 0 1 9-1.6A4.6 4.6 0 0 1 41 2c0 5.5-9 11-9 11z" fill="#FF4F8B"/></g>',
  flag:'<g class="fx-hat"><path d="M32 15V-2" stroke="#7C5CFF" stroke-width="2.4" stroke-linecap="round"/><rect x="33" y="-2" width="16" height="4" fill="#CE1126"/><rect x="33" y="2" width="16" height="4" fill="#FCD116"/><rect x="33" y="6" width="16" height="4" fill="#006B3F"/><path d="M41 2.6l.7 1.4 1.5.2-1.1 1 .3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1 1.5-.2z" fill="#000"/></g>',
  flower:'<g class="fx-hat">'+[0,72,144,216,288].map(a=>`<circle cx="${32+5*Math.cos(a*Math.PI/180)}" cy="${4+5*Math.sin(a*Math.PI/180)}" r="3.6" fill="#FF9EC7"/>`).join('')+'<circle cx="32" cy="4" r="3" fill="#FFC64D"/></g>',
  leaf:'<g class="fx-hat"><path d="M32 14C26 8 27 0 36-3c2 7 0 13-4 17z" fill="#3CB371"/><path d="M32 14c1-6 2-10 4-14" stroke="#1E7A45" stroke-width="1.6" fill="none"/></g>',
  moon:'<g class="fx-hat"><path d="M36-2a8 8 0 1 0 4 14 6.5 6.5 0 1 1-4-14z" fill="#FFC64D"/><path d="M44 1l.8 1.7 1.8.3-1.3 1.3.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.3 1.8-.3z" fill="#FFE29A"/></g>'}[k]||'')}
var FEST=null,FEST_DAY='';
function festRefresh(){const ds=todayStr();if(FEST_DAY===ds)return FEST;FEST_DAY=ds;FEST=festNow();window.FEST=FEST;festPaint();return FEST}
// The background layer: a few slow snowflakes (Christmas) or faint twinkling stars (New Year, Ramadan and Eid).
// It sits behind the page, so it never covers a card, a word or a button.
function festPaint(){let L=document.getElementById('festfx');const f=FEST;document.documentElement.dataset.fest=f?f.k:'';
  document.getElementById('festbot')?.remove();
  if(!f){L?.remove();festIcon();return}
  if(!L){L=document.createElement('div');L.id='festfx';L.setAttribute('aria-hidden','true');(document.getElementById('screen')||document.body).prepend(L)}
  const h=festParts(f);
  L.innerHTML=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${FXART.defs}</defs></svg>`+h;festIcon()}
// Snow: crystal snowflakes with six branches, and soft round flakes for depth. Stars: faint four-point twinkles.
const FFLAKE='M0 0L0 -7M0 -4.4L-1.47 -6.03M0 -4.4L1.47 -6.03M0 -2.4L-1 -3.51M0 -2.4L1 -3.51M0 0L6.06 -3.5M3.81 -2.2L4.49 -4.29M3.81 -2.2L5.96 -1.74M2.08 -1.2L2.54 -2.63M2.08 -1.2L3.55 -0.89M0 0L6.06 3.5M3.81 2.2L5.96 1.74M3.81 2.2L4.49 4.29M2.08 1.2L3.55 0.89M2.08 1.2L2.54 2.63M0 0L0 7M0 4.4L1.47 6.03M0 4.4L-1.47 6.03M0 2.4L1 3.51M0 2.4L-1 3.51M0 0L-6.06 3.5M-3.81 2.2L-4.49 4.29M-3.81 2.2L-5.96 1.74M-2.08 1.2L-2.54 2.63M-2.08 1.2L-3.55 0.89M0 0L-6.06 -3.5M-3.81 -2.2L-5.96 -1.74M-3.81 -2.2L-4.49 -4.29M-2.08 -1.2L-3.55 -0.89M-2.08 -1.2L-2.54 -2.63';
function festParts(f){const S=FSTYLE[f.k]||{},rnd=(a,b)=>a+Math.random()*(b-a);let h='';
  if(S.part==='snow')h=Array.from({length:10},(_,i)=>`<svg class="fflake" viewBox="-8 -8 16 16" style="left:${(i*10+rnd(0,8))%100}%;width:${rnd(11,17)|0}px;animation-delay:${-rnd(0,28)|0}s;animation-duration:${rnd(20,30)|0}s"><path d="${FFLAKE}"/></svg>`).join('')
    +Array.from({length:14},(_,i)=>`<i class="fdot" style="left:${(i*7.3+rnd(0,6))%100}%;width:${rnd(3,6.5).toFixed(1)}px;animation-delay:${-rnd(0,22)|0}s;animation-duration:${rnd(13,22)|0}s"></i>`).join('');
  if(S.part==='spark')h=Array.from({length:10},(_,i)=>`<svg class="fspk" viewBox="-6 -6 12 12" style="left:${(i*10+rnd(1,8))%96}%;top:${rnd(4,70)|0}%;width:${rnd(6,11)|0}px;animation-delay:${-rnd(0,4).toFixed(1)}s"><path d="M0-6L1.3-1.3 6 0 1.3 1.3 0 6-1.3 1.3-6 0-1.3-1.3Z"/></svg>`).join('');
  return h}
// The opening screen joins in: the ribbon drops in across the top with ornaments hanging on long threads at different
// heights, the logo puts on its holiday hat (Christmas: the Santa hat, like the app icon), a picture rests at the bottom
// (Christmas: snow, the tree and a bauble tied with ribbon), snow or stars drift behind, and the greeting fades up
// between two gold sparkles. Nothing covers the logo or the words.
const FSPL={christmas:{hc:'#C21F33',th:'#B88A2A',hl:[['bauble',.78],['goldstar',.8],['silver',.6],['bells',.8],['bauble',.62],['goldstar',.66]]},
  newyear:{hc:'#A8791E',th:'#B88A2A',hl:[['goldstar',.9],['silver',.6],['spark4',1.1],['goldstar',.7],['silver',.5],['spark4',.9]]},
  heart:{hc:'#C2183A',th:'#C46A80',hl:[['heart',1.2],['hearts2',1.15],['heartsm',1.5],['heart',1],['hearts2',1],['heartsm',1.3]]},
  ghana:{hc:'#00703C',th:'#B88A2A',hl:[['flag',1.45],['medal',1.4],['flag',1.25],['medal',1.2]]},
  islamic:{hc:'#0F6B5E',th:'#C99A3A',hl:[['lantern',1.5],['crescent',1.6],['lantern',1.3],['crescent',1.35],['lantern',1.6],['spark4',1.3]]},
  spring:{hc:'#2E7D4A',th:'#6E9A5A',hl:[['blossom',1.6],['leaves',1.7],['blossom',1.35],['leaves',1.45]]},
  farmers:{hc:'#7A5414',th:'#8B6A3E',hl:[['maize',1.5],['leaves',1.7],['maize',1.3],['leaves',1.45]]}};
const FSPL_OF={christmas:'christmas',newyear:'newyear',valentine:'heart',mothers:'heart',womens:'heart',ghana:'ghana',ramadan:'islamic',eid:'islamic',
  hijri:'islamic',mawlid:'islamic',easter:'spring',palm:'spring',farmers:'farmers'};
function festHang(sp){const W=Math.max(320,Math.min(1400,innerWidth||390)),n=Math.max(3,Math.round(W/130)),SW=W/n,A=11,SAG=13,mid=W/2;
  const drops=[118,70,96,52,132,84];let g='',i=0;
  for(let k=0;k<n;k++)for(const q of [.25,.75]){const x=k*SW+SW*q,t=q,yr=A+4*SAG*t*(1-t),[a,sc]=sp.hl[i%sp.hl.length];
    let dr=drops[i%drops.length];if(Math.abs(x-mid)<115)dr=Math.min(dr,96);
    g+=`<g transform="translate(${x.toFixed(1)} ${yr.toFixed(1)})"><g class="s5drop" style="animation-delay:${(.9+i*.11).toFixed(2)}s"><g class="fsw" style="animation-delay:-${(i*1.3%5).toFixed(1)}s"><path d="M0 0V${dr}" stroke="${sp.th}" stroke-width=".9"/><g transform="translate(0 ${dr}) scale(${sc})">${FXART[a]}</g></g></g></g>`;i++}
  return `<svg class="s5hang" viewBox="0 0 ${W} 260" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${g}</svg>`}
function festSplash(){const f=festRefresh(),S=f&&FSTYLE[f.k];if(!S)return {bg:'',hi:'',on:'',hat:''};
  const sp=FSPL[FSPL_OF[f.k]],C=S.card,xmas=f.k==='christmas';
  const ground=!C?'':`<div class="s5ground">${xmas?`<svg class="s5snow" viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 52C70 22 150 44 210 34S330 10 400 38V120H0Z" class="s5s1"/><path d="M0 78C90 52 190 70 260 62S360 48 400 64V120H0Z" class="s5s2"/></svg><svg class="s5brib" viewBox="-40 -70 200 80">${FXART.baubleRib}</svg>`:''}<svg class="s5art" viewBox="0 0 150 160">${FXART.cards[C.art]}</svg></div>`;
  const spk='<svg class="s5spk" viewBox="-6 -6 12 12"><path d="M0-6L1.3-1.3 6 0 1.3 1.3 0 6-1.3 1.3-6 0-1.3-1.3Z"/></svg>';
  return {on:' fest'+(xmas?' xmas':''),bg:`<div class="s5fx" aria-hidden="true">${festParts(f)}</div>${ground}${sp?festHang(sp):''}<div class="s5strip">${festStrip()}</div>`,
    hi:`<div class="s5hi"${sp?` style="--hc:${sp.hc}"`:''}>${spk}<span>${esc(f.hi)}</span>${spk}</div>`,
  hat:xmas?`<g class="s5hat"><g transform="translate(343.5 78.6) rotate(-6) scale(4.2)">${FXART.hat}</g></g>`:''}}
// The browser-tab icon follows the look: the same holiday icon as the Android home screen (fest-icons/), or Donxy in
// his hat on other days of celebration. (An iPhone home-screen icon can't change once it's added.)
const FEST_ICON={christmas:'christmas',newyear:'newyear',ramadan:'islamic',eid:'islamic',hijri:'islamic',mawlid:'islamic',ghana:'ghana',
  easter:'spring',palm:'spring',valentine:'heart',mothers:'heart',womens:'heart',farmers:'farmers'};
function festIcon(){try{let l=document.querySelector('link[rel="icon"]');if(!l)return;l.dataset.base=l.dataset.base||l.href;
  if(!FEST){l.href=l.dataset.base;return}const ic=FEST_ICON[FEST.k];
  l.href=ic?'fest-icons/'+ic+'.png?v=1':'data:image/svg+xml,'+encodeURIComponent(DONXY().replace('class="dxm"','xmlns="http://www.w3.org/2000/svg"'))}catch(e){}}
window.festHat=festHat;
setInterval(()=>{const before=FEST&&FEST.k;FEST_DAY='';festRefresh();if((FEST&&FEST.k)!==before&&typeof render==='function')render()},10*60*1000);

/* ===================== Phone clock check =====================
   StudyFlow plans by date and time, so a wrong phone clock or time zone breaks reminders, plans and holidays.
   During setup we compare the phone's clock with the server's and, if it's off by more than 3 minutes or the time
   zone isn't Ghana time, ask the student to fix it before going on. In the app we check again once a day. */
const CLK={done:0,day:''};
async function clockSkew(){try{const t0=Date.now(),r=await fetch(location.origin+location.pathname.replace(/[^/]*$/,'')+'sw.js?clk='+t0,{method:'HEAD',cache:'no-store'}),t1=Date.now(),h=r.headers.get('date');
  if(!h)return null;const server=new Date(h).getTime()+(t1-t0)/2;return Math.round(((t0+t1)/2-server)/60000)}catch(e){return null}}
async function clockCheck(blocking){if(!navigator.onLine)return false;const skew=await clockSkew(),tz=new Date().getTimezoneOffset();
  const badClock=skew!=null&&Math.abs(skew)>3,badTz=tz!==0&&!D.tzOk;if(!badClock&&!badTz)return false;
  const ios=IOS,real=skew!=null?new Date(Date.now()-skew*60000):null;
  const zone=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){return ''}})();
  sheet(`<div class="clk"><span class="clki"></span><b style="font-size:19px">${badClock?'Your phone\'s time looks wrong':'Your phone is on a different time zone'}</b>
   <p class="mute" style="font-size:13.5px;margin:6px 0 12px">${badClock?`Your phone shows <b>${t12(new Date().getHours()*60+new Date().getMinutes())}</b>, but it's about <b>${t12(real.getHours()*60+real.getMinutes())}</b> in Ghana. `:`Your phone is set to <b>${esc(zone||'another zone')}</b>. `}StudyFlow plans your classes, study sessions and reminders by the clock, so please fix it first.</p>
   <div class="clks"><b>How to fix it</b><ol>${ios?'<li>Open <b>Settings</b> › <b>General</b> › <b>Date & Time</b></li><li>Turn on <b>Set Automatically</b></li><li>Make sure the time zone is <b>Accra</b> (GMT)</li>':'<li>Open <b>Settings</b> › <b>System</b> › <b>Date & time</b></li><li>Turn on <b>Set time automatically</b> and <b>Set time zone automatically</b></li><li>The time zone should be <b>GMT (Accra)</b></li>'}</ol></div>
   <button class="pill full" style="margin-top:14px" data-act="clkagain">I've fixed it, check again</button>
   ${!badClock?`<button class="pill soft full" style="margin-top:8px" data-act="clkok">I'm not in Ghana, continue</button>`:blocking?'':`<button class="pill soft full" style="margin-top:8px" data-act="closesheet">Remind me later</button>`}</div>`);
  if(blocking){const s=document.getElementById('sheet');s?.classList.add('lock')}
  return true}
function clockGate(){const stg=st.stage;
  if(['welcome','name','setup','adult'].includes(stg)&&!CLK.done){CLK.done=1;clockCheck(true)}
  else if(stg==='app'&&CLK.day!==todayStr()){CLK.day=todayStr();setTimeout(()=>clockCheck(false),2500)}}
function clockClick(d){if(d.act==='clkagain'){document.getElementById('sheet')?.classList.remove('lock');closeSheet();setTimeout(async()=>{const bad=await clockCheck(st.stage!=='app');if(!bad){toast('Your phone\'s time is right ✓');D.tzOk=0;save();FEST_DAY='';render()}},250);return true}
  if(d.act==='clkok'){document.getElementById('sheet')?.classList.remove('lock');closeSheet();D.tzOk=1;save();return true}return false}

/* ===================== Festive design =====================
   Three quiet touches, each in its own space so nothing is ever covered:
   1. a fine string of lights (or stars, hearts, pennants, lanterns, flowers, leaves) in its own row at the top of Home;
   2. a background layer behind the page (slow snowflakes, or faint twinkling stars);
   3. a line drawing in the corner of the Up next card.
   The Android app draws the same shapes from the same path data (FestiveLayer.kt). */
const FSTYLE={
  christmas:{ch:'swag',part:'snow',mark:'snowflake',sw:{rib:'satin',knot:['bow',1],hang:[['bells',1],['bauble',.76]],dip:[['silver',.42]]},
    card:{art:'tree',bg:['#22427A','#142B55','#0C1B3A'],ink:'#fff',sub:'From all of us at StudyFlow. Rest well and enjoy the season.'}},
  newyear:{ch:'swag',part:'spark',mark:'burst',sw:{rib:'tinsel',knot:['knotstar',1.1],hang:[['goldstar',.95],['silver',.62]],dip:[['spark4',.8]]},
    card:{art:'newyear',bg:['#2A3A6E','#141D42','#0A0F26'],ink:'#fff',sub:'Wishing you a bright new year of learning and big wins.'}},
  valentine:{ch:'swag',mark:'heart',sw:{rib:'satin',knot:['bow',1],hang:[['hearts2',1],['heart',.9]],dip:[['heartsm',.9]]},
    card:{art:'heart',bg:['#FFF2F5','#FFE1E8','#FFD0DB'],ink:'#7A0F24',sub:'Love what you learn. Have a lovely day.'}},
  mothers:{ch:'swag',mark:'flower',sw:{rib:'satin',knot:['bow',1],hang:[['hearts2',1],['blossomL',.9]],dip:[['heartsm',.9]]},
    card:{art:'heart',bg:['#FFF2F5','#FFE1E8','#FFD0DB'],ink:'#7A0F24',sub:'To every mother who helps us learn: thank you.'}},
  womens:{ch:'swag',mark:'flower',sw:{rib:'satin',knot:['bow',1],hang:[['blossomL',.9],['hearts2',1]],dip:[['heartsm',.9]]},
    card:{art:'heart',bg:['#FFF2F5','#FFE1E8','#FFD0DB'],ink:'#7A0F24',sub:'Celebrating the women who lead, teach and inspire.'}},
  ghana:{ch:'swag',mark:'star',sw:{rib:'tri',knot:['rosette',1],hang:[['flag',1]],dip:[['medal',.85]]},
    card:{art:'ghana',bg:['#FFFBEF','#FBF2DA','#F3E6C4'],ink:'#1F2B22',sub:'Proud of Ghana. Keep learning, keep building.'}},
  easter:{ch:'swag',mark:'flower',sw:{rib:'vine',knot:['blossoms',.85],hang:[['blossomL',.95]],dip:[['leaves',.85]]},
    card:{art:'spring',bg:['#F2FBF5','#E0F5E8','#CDEDD9'],ink:'#1E5B3A',sub:'Wishing you joy, hope and new beginnings.'}},
  palm:{ch:'swag',mark:'palm',sw:{rib:'vine',knot:['blossoms',.85],hang:[['blossomL',.95]],dip:[['leaves',.85]]},
    card:{art:'palm',bg:['#F2FBF5','#E0F5E8','#CDEDD9'],ink:'#1E5B3A',sub:'Wishing you a blessed Palm Sunday.'}},
  ramadan:{ch:'swag',part:'spark',mark:'crescent',sw:{rib:'chain',knot:['ringgold',1],hang:[['lanternL',.9],['lantern',.9]],dip:[['crescent',.9]]},
    card:{art:'islamic',bg:['#16605A','#0D3F40','#082A2E'],ink:'#fff',sub:'Wishing you a blessed and peaceful Ramadan.'}},
  eid:{ch:'swag',part:'spark',mark:'crescent',sw:{rib:'chain',knot:['ringgold',1],hang:[['lanternL',.9],['lantern',.9]],dip:[['crescent',.9]]},
    card:{art:'islamic',bg:['#16605A','#0D3F40','#082A2E'],ink:'#fff',sub:'Wishing you joy, peace and blessings.'}},
  hijri:{ch:'swag',part:'spark',mark:'crescent',sw:{rib:'chain',knot:['ringgold',1],hang:[['lanternL',.9],['lantern',.9]],dip:[['crescent',.9]]},
    card:{art:'islamic',bg:['#16605A','#0D3F40','#082A2E'],ink:'#fff',sub:'Wishing you a blessed new year.'}},
  mawlid:{ch:'swag',part:'spark',mark:'crescent',sw:{rib:'chain',knot:['ringgold',1],hang:[['lanternL',.9],['lantern',.9]],dip:[['crescent',.9]]},
    card:{art:'islamic',bg:['#16605A','#0D3F40','#082A2E'],ink:'#fff',sub:'Wishing you peace and blessings.'}},
  farmers:{ch:'swag',mark:'sprout',sw:{rib:'twine',hang:[['maize',1.05],['leaves',1.2]],dip:[['leaves',.85]]},
    card:{art:'farmers',bg:['#FFF8DE','#FCEBB4','#F6DC8C'],ink:'#4A3410',sub:'Thank you to the farmers who feed the nation.'}},
  teachers:{ch:'pennant',cols:['#2F5D9E','#E8B23A','#3E9B63'],wire:['#5A6B85','#A9B6CC'],mark:'book'},
  fathers:{ch:'pennant',cols:['#2F5D9E','#E8B23A'],wire:['#5A6B85','#A9B6CC'],mark:'star'}};
// Ribbons for the swags: [colour, width, shift up or down, extra attributes]
const FRIB={satin:[['#8E0C1B',6.4,0],['#D8263A',3.6,-.6],['#FF9AA2',1,-1.7,'opacity=".55"']],
  tinsel:[['#8A6414',6.4,0],['#E2B03E',3.6,-.6],['#FFF1B8',1.6,-1.2,'stroke-dasharray=".1 3.2" stroke-linecap="round"']],
  tri:[['#CE1126',2.4,-2.3],['#FCD116',2.4,0],['#006B3F',2.4,2.3]],
  chain:[['#B88A2A',1,0],['#E6B548',2.6,0,'stroke-dasharray=".1 3.6" stroke-linecap="round"']],
  vine:[['#3F7F4A',2.8,0],['#8CCB86',1,-.7,'opacity=".8"']],
  twine:[['#7A5A32',3,0],['#C9A46C',1.2,-.5,'stroke-dasharray="2.4 2"']]};
// Each charm hangs from a point on the wire (0,0); y goes down. Parts: cap, glow [x,y,r], main, hi, line, core, vein, flag.
const FCHARM={
  bulb:[['cap','M-1.7 0h3.4v3.4h-3.4z'],['glow',[0,9,8]],['main','M0 3.2C2.5 3.2 3.9 5.9 3.9 8.8 3.9 11.9 2.1 14.2 0 14.2S-3.9 11.9-3.9 8.8C-3.9 5.9-2.5 3.2 0 3.2Z'],['hi','M-2.1 6.6a.8 1.5 0 1 0 1.6 0a.8 1.5 0 1 0-1.6 0Z']],
  star:[['line','M0 0V4.5'],['glow',[0,10,8]],['main','M0 4.5L1.5 8.5 5.5 10 1.5 11.5 0 15.5-1.5 11.5-5.5 10-1.5 8.5Z']],
  heart:[['line','M0 0V4.6'],['main','M0 15C-3.5 12.7-5.5 10.4-5.5 8-5.5 6.2-4.2 5-2.7 5-1.5 5-.5 5.7 0 6.7 .5 5.7 1.5 5 2.7 5 4.2 5 5.5 6.2 5.5 8 5.5 10.4 3.5 12.7 0 15Z']],
  pennant:[['main','M-7.5 0L7.5 0 0 13Z'],['flag','M0 2.6l.95 1.95 2.15.3-1.55 1.5.37 2.13L0 7.47l-1.92 1.01.37-2.13-1.55-1.5 2.15-.3Z']],
  lantern:[['line','M0 0V3'],['cap','M-2.6 3H2.6L3.6 5H-3.6Z'],['glow',[0,10,8]],['main','M-4 5H4L3.3 14H-3.3Z'],['cap','M-2.6 14H2.6L2 15.6H-2Z'],['hi','M-.9 6.6H.9V12.4H-.9Z']],
  flower:[['line','M0 0V3.2'],['main','M-2.3 5.9a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM0.27 7.77a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM-0.71 10.78a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM-3.89 10.78a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0ZM-4.87 7.77a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0Z'],['core','M-1.5 8.6a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z']],
  leaf:[['line','M0 0V2.4'],['main','M0 2.4C3.9 4.8 4.6 9.8 0 14.8-4.6 9.8-3.9 4.8 0 2.4Z'],['vein','M0 4.6V13']]};
const FMARK={
  snowflake:'M32 27L32 4M32 20L27.05 15.05M32 20L36.95 15.05M32 12L28.46 8.46M32 12L35.54 8.46M36.33 29.5L56.25 18M42.39 26L44.2 19.24M42.39 26L49.15 27.81M49.32 22L50.61 17.17M49.32 22L54.15 23.29M36.33 34.5L56.25 46M42.39 38L49.15 36.19M42.39 38L44.2 44.76M49.32 42L54.15 40.71M49.32 42L50.61 46.83M32 37L32 60M32 44L36.95 48.95M32 44L27.05 48.95M32 52L35.54 55.54M32 52L28.46 55.54M27.67 34.5L7.75 46M21.61 38L19.8 44.76M21.61 38L14.85 36.19M14.68 42L13.39 46.83M14.68 42L9.85 40.71M27.67 29.5L7.75 18M21.61 26L14.85 27.81M21.61 26L19.8 19.24M14.68 22L9.85 23.29M14.68 22L13.39 17.17M32 27L36.33 29.5L36.33 34.5L32 37L27.67 34.5L27.67 29.5Z',
  burst:'M32 23L32 8M30.7 4a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M35.44 23.69L38.51 16.29M38.36 25.64L48.97 15.03M50.5 12.2a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M40.31 28.56L47.71 25.49M41 32L56 32M58.7 32a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M40.31 35.44L47.71 38.51M38.36 38.36L48.97 48.97M50.5 51.8a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M35.44 40.31L38.51 47.71M32 41L32 56M30.7 60a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M28.56 40.31L25.49 47.71M25.64 38.36L15.03 48.97M10.9 51.8a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M23.69 35.44L16.29 38.51M23 32L8 32M2.7 32a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M23.69 28.56L16.29 25.49M25.64 25.64L15.03 15.03M10.9 12.2a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M28.56 23.69L25.49 16.29',
  heart:'M32 53C20 45 9 35 9 23.5C9 16 14.5 11 21 11C26 11 30 14 32 18C34 14 38 11 43 11C49.5 11 55 16 55 23.5C55 35 44 45 32 53Z',
  star:'M32 8L38.17 25.51L56.73 25.97L41.99 37.24L47.28 55.03L32 44.5L16.72 55.03L22.01 37.24L7.27 25.97L25.83 25.51Z',
  flower:'M28.93 25.71Q19.14 12.93 32 6Q44.86 12.93 35.07 25.71M37.04 27.14Q46.16 13.88 56.73 23.97Q54.11 38.34 38.93 32.97M38.18 35.29Q53.61 39.87 47.28 53.03Q32.8 54.99 33.22 38.89M30.78 38.89Q31.2 54.99 16.72 53.03Q10.39 39.87 25.82 35.29M25.07 32.97Q9.89 38.34 7.27 23.97Q17.84 13.88 26.96 27.14M26.5 32a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0',
  crescent:'M29 13A21 21 0 1 0 49.16 39.88A17 17 0 1 1 29 13ZM50 8L51.7 12.65L56.66 12.84L52.76 15.9L54.11 20.66L50 17.9L45.89 20.66L47.24 15.9L43.34 12.84L48.3 12.65Z',
  sprout:'M32 56C32 46 31 38 32 28M32 42C26 42 17 38 13 28C22 27 29 32 32 42ZM32 42C25 38 19 33 15.5 29.5M32 32C37 31 46 26 51 14C41 13 34 20 32 32ZM32 32C37 26 43 20 48.5 16',
  book:'M32 19C26 14 16 13 8 15V50C16 48 26 49 32 54C38 49 48 48 56 50V15C48 13 38 14 32 19ZM32 19V54M14 23C19 22.5 23 23 27 25M14 30C19 29.5 23 30 27 32M37 25C41 23 45 22.5 50 23M37 32C41 30 45 29.5 50 30',
  palm:'M14 58Q24 34 54 12M16.35 52.92Q10.36 49.86 10.97 41.93M16.35 52.92Q22.35 55.97 28.41 50.82M19.16 47.88Q13.76 44.61 14.87 37.23M19.16 47.88Q24.56 51.14 30.58 46.74M22.42 42.88Q17.59 39.5 19.09 32.7M22.42 42.88Q27.25 46.27 33.13 42.54M26.13 37.94Q21.85 34.52 23.64 28.3M26.13 37.94Q30.41 41.36 36.08 38.25M30.3 33.03Q26.54 29.65 28.52 24.01M30.3 33.03Q34.06 36.42 39.46 33.85M34.91 28.18Q31.64 24.89 33.73 19.82M34.91 28.18Q38.19 31.46 43.26 29.38M39.98 23.36Q37.15 20.23 39.28 15.72M39.98 23.36Q42.82 26.5 47.52 24.83M45.51 18.6Q43.09 15.66 45.19 11.69M45.51 18.6Q47.93 21.53 52.23 20.22'};
// Christmas ornaments (drawn for StudyFlow; the Android app uses the same drawings as images). Hang point at (0,0).
const FXART={defs:"<linearGradient id=\"fxGoldH\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#7A4E0E\"/><stop offset=\".28\" stop-color=\"#F9DE7E\"/><stop offset=\".5\" stop-color=\"#E2B03E\"/><stop offset=\".8\" stop-color=\"#B07A1C\"/><stop offset=\"1\" stop-color=\"#6B430B\"/></linearGradient>\n<linearGradient id=\"fxGoldV\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F6D77A\"/><stop offset=\"1\" stop-color=\"#A8741A\"/></linearGradient>\n<radialGradient id=\"fxRed\" cx=\".36\" cy=\".3\" r=\".78\"><stop offset=\"0\" stop-color=\"#FF8A86\"/><stop offset=\".3\" stop-color=\"#E3293B\"/><stop offset=\".78\" stop-color=\"#A10E1F\"/><stop offset=\"1\" stop-color=\"#6E0812\"/></radialGradient>\n<radialGradient id=\"fxSilver\" cx=\".36\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".35\" stop-color=\"#DDE3EA\"/><stop offset=\".8\" stop-color=\"#8E99A8\"/><stop offset=\"1\" stop-color=\"#5E6877\"/></radialGradient>\n<linearGradient id=\"fxBowRed\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F44A57\"/><stop offset=\".55\" stop-color=\"#C8182C\"/><stop offset=\"1\" stop-color=\"#820A18\"/></linearGradient>\n<linearGradient id=\"fxTree\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#1A5A37\"/><stop offset=\".45\" stop-color=\"#2F7F50\"/><stop offset=\"1\" stop-color=\"#174E30\"/></linearGradient>\n<linearGradient id=\"fxGold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFEFAE\"/><stop offset=\".45\" stop-color=\"#E6B548\"/><stop offset=\"1\" stop-color=\"#9A6A16\"/></linearGradient>\n<radialGradient id=\"fxGoldR\" cx=\".36\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFF3C4\"/><stop offset=\".35\" stop-color=\"#EBC05A\"/><stop offset=\".8\" stop-color=\"#B07E1E\"/><stop offset=\"1\" stop-color=\"#7A5410\"/></radialGradient>\n<radialGradient id=\"fxHeart\" cx=\".3\" cy=\".28\" r=\".85\"><stop offset=\"0\" stop-color=\"#FF7A8A\"/><stop offset=\".35\" stop-color=\"#EE3446\"/><stop offset=\".8\" stop-color=\"#B9142A\"/><stop offset=\"1\" stop-color=\"#860A1E\"/></radialGradient>\n<radialGradient id=\"fxGlow\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#FFD36B\" stop-opacity=\".75\"/><stop offset=\"1\" stop-color=\"#FFB33B\" stop-opacity=\"0\"/></radialGradient>\n<linearGradient id=\"fxGlass\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFF4C8\"/><stop offset=\".5\" stop-color=\"#FFD067\"/><stop offset=\"1\" stop-color=\"#F0962E\"/></linearGradient>\n<radialGradient id=\"fxPetal\" cx=\".5\" cy=\".85\" r=\".9\"><stop offset=\"0\" stop-color=\"#E9608E\"/><stop offset=\".5\" stop-color=\"#F59DBA\"/><stop offset=\"1\" stop-color=\"#FFD4E2\"/></radialGradient>\n<linearGradient id=\"fxLeaf\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7BCB6E\"/><stop offset=\"1\" stop-color=\"#2E7D32\"/></linearGradient>\n<linearGradient id=\"fxCorn\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#F7C948\"/><stop offset=\".5\" stop-color=\"#FFE38A\"/><stop offset=\"1\" stop-color=\"#D99A14\"/></linearGradient>\n<linearGradient id=\"shV\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F0434F\"/><stop offset=\".45\" stop-color=\"#C8182A\"/><stop offset=\"1\" stop-color=\"#7E0A16\"/></linearGradient>\n<linearGradient id=\"shF\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".6\" stop-color=\"#EEF1F5\"/><stop offset=\"1\" stop-color=\"#C9D0DA\"/></linearGradient>\n<radialGradient id=\"shP\" cx=\".38\" cy=\".32\" r=\".75\"><stop offset=\"0\" stop-color=\"#FFFFFF\"/><stop offset=\".65\" stop-color=\"#E9EDF2\"/><stop offset=\"1\" stop-color=\"#B9C2CE\"/></radialGradient>\n<linearGradient id=\"shB\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E8303F\"/><stop offset=\"1\" stop-color=\"#9E0F1E\"/></linearGradient>\n<linearGradient id=\"shG\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#FFE9A0\"/><stop offset=\".45\" stop-color=\"#E3B24A\"/><stop offset=\"1\" stop-color=\"#9A6A16\"/></linearGradient>",
  bauble:"<path d=\"M0 0V5\" stroke=\"#B88A2A\" stroke-width=\".9\"/><rect x=\"-4.5\" y=\"4.5\" width=\"9\" height=\"6.2\" rx=\"1.4\" fill=\"url(#fxGoldH)\"/><path d=\"M-4.5 6.6h9M-4.5 8.6h9\" stroke=\"#7A520F\" stroke-width=\".45\" opacity=\".7\"/>\n<circle cx=\"0\" cy=\"30\" r=\"20\" fill=\"url(#fxRed)\"/>\n<g fill=\"none\" stroke=\"#F0C75A\" stroke-width=\"1.05\" stroke-linecap=\"round\" opacity=\".95\"><path d=\"M-19.4 29C-13 23 -7 35 0 29S13 23 19.4 29\"/><path d=\"M-3.3 38.5L-3.58 39.76L-4.15 40.89L-4.97 41.81L-5.97 42.49L-7.08 42.88L-8.22 42.97L-9.32 42.79L-10.31 42.34L-11.13 41.68L-11.74 40.85L-12.11 39.93L-12.24 38.97L-12.12 38.04L-11.78 37.2L-11.26 36.5L-10.59 35.97L-9.85 35.63L-9.07 35.51L-8.32 35.58L-7.63 35.83L-7.06 36.23L-6.63 36.74L-6.35 37.32L-6.24 37.92L-6.29 38.5L-6.48 39.02L-6.77 39.45L-7.15 39.77L-7.57 39.96L-8 40.03L-8.41 39.99L-8.76 39.85L-9.03 39.63L-9.22 39.37L-9.32 39.1L-9.33 38.83L-9.27 38.6L-9.15 38.42L-9 38.3L-8.84 38.26\"/><path d=\"M13.4 39L13.18 38L12.74 37.09L12.11 36.34L11.35 35.77L10.49 35.4L9.59 35.25L8.71 35.32L7.89 35.59L7.18 36.02L6.6 36.6L6.2 37.28L5.97 38.02L5.93 38.76L6.05 39.47L6.34 40.1L6.75 40.63L7.26 41.04L7.83 41.3L8.42 41.41L9 41.38L9.53 41.21L9.99 40.94L10.35 40.58L10.59 40.16L10.73 39.72L10.75 39.28L10.66 38.87L10.49 38.52L10.25 38.23L9.96 38.04L9.66 37.92L9.36 37.9L9.08 37.94L8.85 38.05L8.67 38.21L8.56 38.39L8.5 38.57L8.51 38.75L8.56 38.89L8.65 39\"/><path d=\"M8.6 18.5L8.43 17.73L8.11 17.04L7.65 16.45L7.08 15.98L6.45 15.66L5.77 15.49L5.09 15.48L4.45 15.61L3.87 15.88L3.37 16.26L2.98 16.72L2.72 17.24L2.58 17.8L2.56 18.35L2.67 18.87L2.88 19.34L3.19 19.73L3.56 20.04L3.97 20.24L4.4 20.35L4.82 20.35L5.22 20.26L5.57 20.1L5.86 19.86L6.08 19.58L6.22 19.28L6.28 18.96L6.27 18.66L6.19 18.39L6.06 18.16L5.89 17.97L5.69 17.85L5.49 17.78L5.29 17.77L5.11 17.81L4.96 17.88L4.85 17.98L4.78 18.1L4.75 18.22L4.77 18.33\"/><path d=\"M-3 41.5C-1 45 3 45.5 5 44\"/></g>\n<ellipse cx=\"-7.5\" cy=\"20\" rx=\"5.4\" ry=\"3\" fill=\"#fff\" opacity=\".38\" transform=\"rotate(-32 -7.5 20)\"/>",
  silver:"<path d=\"M0 0V5\" stroke=\"#B88A2A\" stroke-width=\".9\"/><rect x=\"-4.5\" y=\"4.5\" width=\"9\" height=\"6.2\" rx=\"1.4\" fill=\"url(#fxGoldH)\"/><path d=\"M-4.5 6.6h9M-4.5 8.6h9\" stroke=\"#7A520F\" stroke-width=\".45\" opacity=\".7\"/>\n<circle cx=\"0\" cy=\"30\" r=\"20\" fill=\"url(#fxSilver)\"/>\n<g fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.05\" stroke-linecap=\"round\" opacity=\".75\"><path d=\"M-19.4 29C-13 23 -7 35 0 29S13 23 19.4 29\"/><path d=\"M-3.3 38.5L-3.58 39.76L-4.15 40.89L-4.97 41.81L-5.97 42.49L-7.08 42.88L-8.22 42.97L-9.32 42.79L-10.31 42.34L-11.13 41.68L-11.74 40.85L-12.11 39.93L-12.24 38.97L-12.12 38.04L-11.78 37.2L-11.26 36.5L-10.59 35.97L-9.85 35.63L-9.07 35.51L-8.32 35.58L-7.63 35.83L-7.06 36.23L-6.63 36.74L-6.35 37.32L-6.24 37.92L-6.29 38.5L-6.48 39.02L-6.77 39.45L-7.15 39.77L-7.57 39.96L-8 40.03L-8.41 39.99L-8.76 39.85L-9.03 39.63L-9.22 39.37L-9.32 39.1L-9.33 38.83L-9.27 38.6L-9.15 38.42L-9 38.3L-8.84 38.26\"/><path d=\"M13.4 39L13.18 38L12.74 37.09L12.11 36.34L11.35 35.77L10.49 35.4L9.59 35.25L8.71 35.32L7.89 35.59L7.18 36.02L6.6 36.6L6.2 37.28L5.97 38.02L5.93 38.76L6.05 39.47L6.34 40.1L6.75 40.63L7.26 41.04L7.83 41.3L8.42 41.41L9 41.38L9.53 41.21L9.99 40.94L10.35 40.58L10.59 40.16L10.73 39.72L10.75 39.28L10.66 38.87L10.49 38.52L10.25 38.23L9.96 38.04L9.66 37.92L9.36 37.9L9.08 37.94L8.85 38.05L8.67 38.21L8.56 38.39L8.5 38.57L8.51 38.75L8.56 38.89L8.65 39\"/><path d=\"M8.6 18.5L8.43 17.73L8.11 17.04L7.65 16.45L7.08 15.98L6.45 15.66L5.77 15.49L5.09 15.48L4.45 15.61L3.87 15.88L3.37 16.26L2.98 16.72L2.72 17.24L2.58 17.8L2.56 18.35L2.67 18.87L2.88 19.34L3.19 19.73L3.56 20.04L3.97 20.24L4.4 20.35L4.82 20.35L5.22 20.26L5.57 20.1L5.86 19.86L6.08 19.58L6.22 19.28L6.28 18.96L6.27 18.66L6.19 18.39L6.06 18.16L5.89 17.97L5.69 17.85L5.49 17.78L5.29 17.77L5.11 17.81L4.96 17.88L4.85 17.98L4.78 18.1L4.75 18.22L4.77 18.33\"/><path d=\"M-3 41.5C-1 45 3 45.5 5 44\"/></g>\n<ellipse cx=\"-7.5\" cy=\"20\" rx=\"5.4\" ry=\"3\" fill=\"#fff\" opacity=\".38\" transform=\"rotate(-32 -7.5 20)\"/>",
  bells:"<path d=\"M0 0C-1.2 2.4 1.2 4.4 0 7\" stroke=\"#C9962F\" stroke-width=\"1.5\" fill=\"none\"/><g transform=\"translate(7.5 9) rotate(-20)\"><path d=\"M0 0C-6.5 0-8.6 4.6-9 10-9.4 16-10.6 19.5-14 22.5H14C10.6 19.5 9.4 16 9 10 8.6 4.6 6.5 0 0 0Z\" fill=\"url(#fxGoldH)\"/><path d=\"M0 0C-6.5 0-8.6 4.6-9 10-9.4 16-10.6 19.5-14 22.5H14C10.6 19.5 9.4 16 9 10 8.6 4.6 6.5 0 0 0Z\" fill=\"#3A2406\" opacity=\".18\"/>\n<path d=\"M-9.4 14.6C-3 15.8 3 15.8 9.4 14.6M-10.3 17.6C-3.5 18.9 3.5 18.9 10.3 17.6\" stroke=\"#7A520F\" stroke-width=\".55\" fill=\"none\" opacity=\".75\"/>\n<circle cx=\"1.6\" cy=\"25.4\" r=\"2.3\" fill=\"url(#fxGoldV)\"/><path d=\"M-14.8 22.4C-14.8 24.6 14.8 24.6 14.8 22.4 14.8 20.9-14.8 20.9-14.8 22.4Z\" fill=\"url(#fxGoldV)\"/>\n<path d=\"M-5.6 3.4C-7.2 7.5-7.1 13.5-8.8 19.4\" stroke=\"#FFF4C8\" stroke-width=\"1.1\" fill=\"none\" opacity=\".55\" stroke-linecap=\"round\"/><circle cy=\"-.6\" r=\"1.7\" fill=\"#C9962F\"/></g><g transform=\"translate(-7.5 9) rotate(20)\"><path d=\"M0 0C-6.5 0-8.6 4.6-9 10-9.4 16-10.6 19.5-14 22.5H14C10.6 19.5 9.4 16 9 10 8.6 4.6 6.5 0 0 0Z\" fill=\"url(#fxGoldH)\"/>\n<path d=\"M-9.4 14.6C-3 15.8 3 15.8 9.4 14.6M-10.3 17.6C-3.5 18.9 3.5 18.9 10.3 17.6\" stroke=\"#7A520F\" stroke-width=\".55\" fill=\"none\" opacity=\".75\"/>\n<circle cx=\"1.6\" cy=\"25.4\" r=\"2.3\" fill=\"url(#fxGoldV)\"/><path d=\"M-14.8 22.4C-14.8 24.6 14.8 24.6 14.8 22.4 14.8 20.9-14.8 20.9-14.8 22.4Z\" fill=\"url(#fxGoldV)\"/>\n<path d=\"M-5.6 3.4C-7.2 7.5-7.1 13.5-8.8 19.4\" stroke=\"#FFF4C8\" stroke-width=\"1.1\" fill=\"none\" opacity=\".55\" stroke-linecap=\"round\"/><circle cy=\"-.6\" r=\"1.7\" fill=\"#C9962F\"/></g><g transform=\"translate(0 8.5) scale(.8)\"><g><path d=\"M-1 1C-2.6 5-5.6 9.4-8.4 13.6L-5.6 12.9-4.8 15.8C-2.6 11.6-.4 6.4 1.4 1.4Z\" fill=\"url(#fxBowRed)\"/><path d=\"M1 1C2.8 5.4 5.2 9.6 7.6 13.2L4.8 12.8 4 15.6C2 11.4.2 6.4-1.2 1.4Z\" fill=\"#9E0E1E\"/>\n<path d=\"M0 0C-4 -6.4-13.4-9.6-15.6-4.2-17 0-9.4 2.6 0 0Z\" fill=\"url(#fxBowRed)\"/><path d=\"M0 0C4-6.4 13.4-9.6 15.6-4.2 17 0 9.4 2.6 0 0Z\" fill=\"url(#fxBowRed)\"/>\n<path d=\"M-2 -.6C-5-4-10.5-5.8-12.6-3.6\" stroke=\"#6E0812\" stroke-width=\".9\" fill=\"none\" opacity=\".55\"/><path d=\"M2 -.6C5-4 10.5-5.8 12.6-3.6\" stroke=\"#6E0812\" stroke-width=\".9\" fill=\"none\" opacity=\".55\"/>\n<path d=\"M-13.6-5.6C-11-8.2-6.5-7.4-3.4-4.2\" stroke=\"#FF9AA2\" stroke-width=\".8\" fill=\"none\" opacity=\".6\" stroke-linecap=\"round\"/><path d=\"M13.6-5.6C11-8.2 6.5-7.4 3.4-4.2\" stroke=\"#FF9AA2\" stroke-width=\".8\" fill=\"none\" opacity=\".6\" stroke-linecap=\"round\"/>\n<rect x=\"-2.8\" y=\"-2.8\" width=\"5.6\" height=\"5.4\" rx=\"1.6\" fill=\"#B3122A\"/><path d=\"M-1.6-1.6h2\" stroke=\"#FF8A94\" stroke-width=\".7\" opacity=\".7\" stroke-linecap=\"round\"/></g></g>",
  bow:"<g><path d=\"M-1 1C-2.6 5-5.6 9.4-8.4 13.6L-5.6 12.9-4.8 15.8C-2.6 11.6-.4 6.4 1.4 1.4Z\" fill=\"url(#fxBowRed)\"/><path d=\"M1 1C2.8 5.4 5.2 9.6 7.6 13.2L4.8 12.8 4 15.6C2 11.4.2 6.4-1.2 1.4Z\" fill=\"#9E0E1E\"/>\n<path d=\"M0 0C-4 -6.4-13.4-9.6-15.6-4.2-17 0-9.4 2.6 0 0Z\" fill=\"url(#fxBowRed)\"/><path d=\"M0 0C4-6.4 13.4-9.6 15.6-4.2 17 0 9.4 2.6 0 0Z\" fill=\"url(#fxBowRed)\"/>\n<path d=\"M-2 -.6C-5-4-10.5-5.8-12.6-3.6\" stroke=\"#6E0812\" stroke-width=\".9\" fill=\"none\" opacity=\".55\"/><path d=\"M2 -.6C5-4 10.5-5.8 12.6-3.6\" stroke=\"#6E0812\" stroke-width=\".9\" fill=\"none\" opacity=\".55\"/>\n<path d=\"M-13.6-5.6C-11-8.2-6.5-7.4-3.4-4.2\" stroke=\"#FF9AA2\" stroke-width=\".8\" fill=\"none\" opacity=\".6\" stroke-linecap=\"round\"/><path d=\"M13.6-5.6C11-8.2 6.5-7.4 3.4-4.2\" stroke=\"#FF9AA2\" stroke-width=\".8\" fill=\"none\" opacity=\".6\" stroke-linecap=\"round\"/>\n<rect x=\"-2.8\" y=\"-2.8\" width=\"5.6\" height=\"5.4\" rx=\"1.6\" fill=\"#B3122A\"/><path d=\"M-1.6-1.6h2\" stroke=\"#FF8A94\" stroke-width=\".7\" opacity=\".7\" stroke-linecap=\"round\"/></g>",
  goldstar:"<path d=\"M0 0V5\" stroke=\"#B88A2A\" stroke-width=\".9\"/><path d=\"M0 15L0 4.5L2.59 11.44Z\" fill=\"#FFE58F\"/><path d=\"M0 15L2.59 11.44L9.99 11.76Z\" fill=\"#C8901F\"/><path d=\"M0 15L9.99 11.76L4.18 16.36Z\" fill=\"#FFE58F\"/><path d=\"M0 15L4.18 16.36L6.17 23.49Z\" fill=\"#C8901F\"/><path d=\"M0 15L6.17 23.49L0 19.4Z\" fill=\"#FFE58F\"/><path d=\"M0 15L0 19.4L-6.17 23.49Z\" fill=\"#C8901F\"/><path d=\"M0 15L-6.17 23.49L-4.18 16.36Z\" fill=\"#FFE58F\"/><path d=\"M0 15L-4.18 16.36L-9.99 11.76Z\" fill=\"#C8901F\"/><path d=\"M0 15L-9.99 11.76L-2.59 11.44Z\" fill=\"#FFE58F\"/><path d=\"M0 15L-2.59 11.44L0 4.5Z\" fill=\"#C8901F\"/><path d=\"M0 4.5L2.59 11.44L9.99 11.76L4.18 16.36L6.17 23.49L0 19.4L-6.17 23.49L-4.18 16.36L-9.99 11.76L-2.59 11.44Z\" fill=\"none\" stroke=\"#8A5F12\" stroke-width=\".5\" stroke-linejoin=\"round\"/><circle cx=\"-2.4\" cy=\"12\" r=\"1.3\" fill=\"#fff\" opacity=\".8\"/>",
  heart:"<path d=\"M0 0V8.18\" stroke=\"#B0566A\" stroke-width=\".8\"/><path transform=\"translate(0 15) rotate(0) scale(11)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"-4.62\" cy=\"10.38\" rx=\"2.64\" ry=\"1.43\" transform=\"rotate(-38 -4.62 10.38)\" fill=\"#fff\" opacity=\".55\"/>",
  hearts2:"<path d=\"M0 0V6\" stroke=\"#B0566A\" stroke-width=\".8\"/><path transform=\"translate(-3.5 15) rotate(-12) scale(10)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"-7.7\" cy=\"10.8\" rx=\"2.4\" ry=\"1.3\" transform=\"rotate(-38 -7.7 10.8)\" fill=\"#fff\" opacity=\".55\"/><path transform=\"translate(5.5 21) rotate(14) scale(7.5)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"2.35\" cy=\"17.85\" rx=\"1.8\" ry=\"0.98\" transform=\"rotate(-38 2.35 17.85)\" fill=\"#fff\" opacity=\".55\"/>",
  heartsm:"<path d=\"M0 0V5.28\" stroke=\"#B0566A\" stroke-width=\".8\"/><path transform=\"translate(0 9) rotate(0) scale(6)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"-2.52\" cy=\"6.48\" rx=\"1.44\" ry=\"0.78\" transform=\"rotate(-38 -2.52 6.48)\" fill=\"#fff\" opacity=\".55\"/>",
  flag:"<rect x=\"-13.6\" y=\"1.7\" width=\"27.2\" height=\"1.8\" rx=\".9\" fill=\"url(#fxGold)\"/><circle cx=\"-13\" cy=\"2.6\" r=\"1.4\" fill=\"#E6B548\"/><circle cx=\"13\" cy=\"2.6\" r=\"1.4\" fill=\"#E6B548\"/><path d=\"M-11 3.4L-10.21 3.75L-9.43 4.07L-8.64 4.34L-7.86 4.54L-7.07 4.67L-6.29 4.7L-5.5 4.64L-4.71 4.48L-3.93 4.26L-3.14 3.96L-2.36 3.63L-1.57 3.28L-0.79 2.94L0 2.64L0.79 2.38L1.57 2.2L2.36 2.11L3.14 2.11L3.93 2.2L4.71 2.38L5.5 2.64L6.29 2.94L7.07 3.28L7.86 3.63L8.64 3.96L9.43 4.26L10.21 4.48L11 4.64L11 9.64L10.21 9.48L9.43 9.26L8.64 8.96L7.86 8.63L7.07 8.28L6.29 7.94L5.5 7.64L4.71 7.38L3.93 7.2L3.14 7.11L2.36 7.11L1.57 7.2L0.79 7.38L0 7.64L-0.79 7.94L-1.57 8.28L-2.36 8.63L-3.14 8.96L-3.93 9.26L-4.71 9.48L-5.5 9.64L-6.29 9.7L-7.07 9.67L-7.86 9.54L-8.64 9.34L-9.43 9.07L-10.21 8.75L-11 8.4Z\" fill=\"#CE1126\"/><path d=\"M-11 8.4L-10.21 8.75L-9.43 9.07L-8.64 9.34L-7.86 9.54L-7.07 9.67L-6.29 9.7L-5.5 9.64L-4.71 9.48L-3.93 9.26L-3.14 8.96L-2.36 8.63L-1.57 8.28L-0.79 7.94L0 7.64L0.79 7.38L1.57 7.2L2.36 7.11L3.14 7.11L3.93 7.2L4.71 7.38L5.5 7.64L6.29 7.94L7.07 8.28L7.86 8.63L8.64 8.96L9.43 9.26L10.21 9.48L11 9.64L11 14.64L10.21 14.48L9.43 14.26L8.64 13.96L7.86 13.63L7.07 13.28L6.29 12.94L5.5 12.64L4.71 12.38L3.93 12.2L3.14 12.11L2.36 12.11L1.57 12.2L0.79 12.38L0 12.64L-0.79 12.94L-1.57 13.28L-2.36 13.63L-3.14 13.96L-3.93 14.26L-4.71 14.48L-5.5 14.64L-6.29 14.7L-7.07 14.67L-7.86 14.54L-8.64 14.34L-9.43 14.07L-10.21 13.75L-11 13.4Z\" fill=\"#FCD116\"/><path d=\"M-11 13.4L-10.21 13.75L-9.43 14.07L-8.64 14.34L-7.86 14.54L-7.07 14.67L-6.29 14.7L-5.5 14.64L-4.71 14.48L-3.93 14.26L-3.14 13.96L-2.36 13.63L-1.57 13.28L-0.79 12.94L0 12.64L0.79 12.38L1.57 12.2L2.36 12.11L3.14 12.11L3.93 12.2L4.71 12.38L5.5 12.64L6.29 12.94L7.07 13.28L7.86 13.63L8.64 13.96L9.43 14.26L10.21 14.48L11 14.64L11 19.64L10.21 19.48L9.43 19.26L8.64 18.96L7.86 18.63L7.07 18.28L6.29 17.94L5.5 17.64L4.71 17.38L3.93 17.2L3.14 17.11L2.36 17.11L1.57 17.2L0.79 17.38L0 17.64L-0.79 17.94L-1.57 18.28L-2.36 18.63L-3.14 18.96L-3.93 19.26L-4.71 19.48L-5.5 19.64L-6.29 19.7L-7.07 19.67L-7.86 19.54L-8.64 19.34L-9.43 19.07L-10.21 18.75L-11 18.4Z\" fill=\"#006B3F\"/><path d=\"M0 7.59L0.6 9.31L2.43 9.35L0.97 10.45L1.5 12.2L0 11.16L-1.5 12.2L-0.97 10.45L-2.43 9.35L-0.6 9.31Z\" fill=\"#111\"/><linearGradient id=\"fxFoldh\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.22\"/><stop offset=\"0.05\" stop-color=\"#fff\" stop-opacity=\"0.2\"/><stop offset=\"0.1\" stop-color=\"#fff\" stop-opacity=\"0.16\"/><stop offset=\"0.15\" stop-color=\"#fff\" stop-opacity=\"0.09\"/><stop offset=\"0.2\" stop-color=\"#fff\" stop-opacity=\"0.01\"/><stop offset=\"0.25\" stop-color=\"#000\" stop-opacity=\"0.07\"/><stop offset=\"0.3\" stop-color=\"#000\" stop-opacity=\"0.14\"/><stop offset=\"0.35\" stop-color=\"#000\" stop-opacity=\"0.19\"/><stop offset=\"0.4\" stop-color=\"#000\" stop-opacity=\"0.22\"/><stop offset=\"0.45\" stop-color=\"#000\" stop-opacity=\"0.21\"/><stop offset=\"0.5\" stop-color=\"#000\" stop-opacity=\"0.18\"/><stop offset=\"0.55\" stop-color=\"#000\" stop-opacity=\"0.12\"/><stop offset=\"0.6\" stop-color=\"#000\" stop-opacity=\"0.04\"/><stop offset=\"0.65\" stop-color=\"#fff\" stop-opacity=\"0.04\"/><stop offset=\"0.7\" stop-color=\"#fff\" stop-opacity=\"0.12\"/><stop offset=\"0.75\" stop-color=\"#fff\" stop-opacity=\"0.18\"/><stop offset=\"0.8\" stop-color=\"#fff\" stop-opacity=\"0.21\"/><stop offset=\"0.85\" stop-color=\"#fff\" stop-opacity=\"0.22\"/><stop offset=\"0.9\" stop-color=\"#fff\" stop-opacity=\"0.19\"/><stop offset=\"0.95\" stop-color=\"#fff\" stop-opacity=\"0.14\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0.07\"/></linearGradient><path d=\"M-11 3.4L-10.21 3.75L-9.43 4.07L-8.64 4.34L-7.86 4.54L-7.07 4.67L-6.29 4.7L-5.5 4.64L-4.71 4.48L-3.93 4.26L-3.14 3.96L-2.36 3.63L-1.57 3.28L-0.79 2.94L0 2.64L0.79 2.38L1.57 2.2L2.36 2.11L3.14 2.11L3.93 2.2L4.71 2.38L5.5 2.64L6.29 2.94L7.07 3.28L7.86 3.63L8.64 3.96L9.43 4.26L10.21 4.48L11 4.64L11 19.64L10.21 19.48L9.43 19.26L8.64 18.96L7.86 18.63L7.07 18.28L6.29 17.94L5.5 17.64L4.71 17.38L3.93 17.2L3.14 17.11L2.36 17.11L1.57 17.2L0.79 17.38L0 17.64L-0.79 17.94L-1.57 18.28L-2.36 18.63L-3.14 18.96L-3.93 19.26L-4.71 19.48L-5.5 19.64L-6.29 19.7L-7.07 19.67L-7.86 19.54L-8.64 19.34L-9.43 19.07L-10.21 18.75L-11 18.4Z\" fill=\"url(#fxFoldh)\"/>",
  medal:"<path d=\"M0 0V3\" stroke=\"#B88A2A\" stroke-width=\".8\"/><circle cx=\"0\" cy=\"8.6\" r=\"5.6\" fill=\"url(#fxGoldR)\"/><path d=\"M0 5.2L0.85 7.63L3.42 7.69L1.38 9.25L2.12 11.71L0 10.25L-2.12 11.71L-1.38 9.25L-3.42 7.69L-0.85 7.63Z\" fill=\"#111\"/>",
  rosette:"<circle cx=\"0\" cy=\"0\" r=\"6\" fill=\"url(#fxGoldR)\"/><path d=\"M0 -3.6L0.91 -1.05L3.61 -0.97L1.47 0.68L2.23 3.27L0 1.75L-2.23 3.27L-1.47 0.68L-3.61 -0.97L-0.91 -1.05Z\" fill=\"#111\"/>",
  lantern:"<path d=\"M0 0V4\" stroke=\"#C99A3A\" stroke-width=\".8\"/><circle cx=\"0\" cy=\"16\" r=\"13\" fill=\"url(#fxGlow)\"/><circle cx=\"0\" cy=\"5.3\" r=\"1.3\" fill=\"none\" stroke=\"#C99A3A\" stroke-width=\".8\"/><path d=\"M-3 9.4Q0 5.4 3 9.4Z\" fill=\"url(#fxGold)\"/><path d=\"M-5 9.4H5L4.2 11H-4.2Z\" fill=\"#B88A2A\"/><path d=\"M-4.2 11H4.2L5.6 17L4 23H-4L-5.6 17Z\" fill=\"url(#fxGlass)\"/><path d=\"M-4.2 11H4.2L5.6 17L4 23H-4L-5.6 17ZM0 11V23M-5.6 17H5.6\" fill=\"none\" stroke=\"#9A6A16\" stroke-width=\".7\" stroke-linejoin=\"round\"/><path d=\"M-4 23H4L3 25H-3Z\" fill=\"#B88A2A\"/><path d=\"M-1.4 25H1.4L0 27.6Z\" fill=\"url(#fxGold)\"/>",
  lanternL:"<path d=\"M0 0V12\" stroke=\"#C99A3A\" stroke-width=\".8\"/><circle cx=\"0\" cy=\"24\" r=\"13\" fill=\"url(#fxGlow)\"/><circle cx=\"0\" cy=\"13.3\" r=\"1.3\" fill=\"none\" stroke=\"#C99A3A\" stroke-width=\".8\"/><path d=\"M-3 17.4Q0 13.4 3 17.4Z\" fill=\"url(#fxGold)\"/><path d=\"M-5 17.4H5L4.2 19H-4.2Z\" fill=\"#B88A2A\"/><path d=\"M-4.2 19H4.2L5.6 25L4 31H-4L-5.6 25Z\" fill=\"url(#fxGlass)\"/><path d=\"M-4.2 19H4.2L5.6 25L4 31H-4L-5.6 25ZM0 19V31M-5.6 25H5.6\" fill=\"none\" stroke=\"#9A6A16\" stroke-width=\".7\" stroke-linejoin=\"round\"/><path d=\"M-4 31H4L3 33H-3Z\" fill=\"#B88A2A\"/><path d=\"M-1.4 33H1.4L0 35.6Z\" fill=\"url(#fxGold)\"/>",
  crescent:"<path d=\"M0 0V3.4\" stroke=\"#C99A3A\" stroke-width=\".8\"/><path d=\"M-0.8 3.8A6.2 6.2 0 1 0 4.93 11.82A4.96 4.96 0 1 1 -0.8 3.8Z\" fill=\"url(#fxGold)\"/><path d=\"M5.6 4.2L6.19 5.79L7.88 5.86L6.55 6.91L7.01 8.54L5.6 7.6L4.19 8.54L4.65 6.91L3.32 5.86L5.01 5.79Z\" fill=\"#FFE58F\"/>",
  spark4:"<path d=\"M0 0V3\" stroke=\"#B88A2A\" stroke-width=\".7\"/><path d=\"M0 3.5L1.6 7.9 6 9.5 1.6 11.1 0 15.5-1.6 11.1-6 9.5-1.6 7.9Z\" fill=\"url(#fxGold)\"/>",
  knotstar:"<path d=\"M0 -5.6L0.92 -2.22L3.96 -3.96L2.22 -0.92L5.6 0L2.22 0.92L3.96 3.96L0.92 2.22L0 5.6L-0.92 2.22L-3.96 3.96L-2.22 0.92L-5.6 0L-2.22 -0.92L-3.96 -3.96L-0.92 -2.22Z\" fill=\"url(#fxGold)\"/><circle r=\"1.6\" fill=\"#FFF1B8\"/>",
  ringgold:"<circle cx=\"0\" cy=\"0\" r=\"3.2\" fill=\"none\" stroke=\"url(#fxGold)\" stroke-width=\"1.4\"/><path d=\"M1.27 -1.27L0.8 0L1.27 1.27L0 0.8L-1.27 1.27L-0.8 0L-1.27 -1.27L0 -0.8Z\" fill=\"#FFE58F\"/>",
  blossoms:"<path transform=\"translate(-3 1) rotate(62)\" d=\"M0 0C3 2.25 3 6.3 0 9C-3 6.3 -3 2.25 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(-3 1) rotate(62)\" d=\"M0 0.9V7.92\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(3 1) rotate(-62)\" d=\"M0 0C3 2.25 3 6.3 0 9C-3 6.3 -3 2.25 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(3 1) rotate(-62)\" d=\"M0 0.9V7.92\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><ellipse cx=\"-4.87\" cy=\"-4.81\" rx=\"3.1\" ry=\"3.84\" transform=\"rotate(8 -4.87 -4.81)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-1.61\" cy=\"-1.67\" rx=\"3.1\" ry=\"3.84\" transform=\"rotate(80 -1.61 -1.67)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-3.6\" cy=\"2.39\" rx=\"3.1\" ry=\"3.84\" transform=\"rotate(152 -3.6 2.39)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-8.07\" cy=\"1.77\" rx=\"3.1\" ry=\"3.84\" transform=\"rotate(224 -8.07 1.77)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-8.85\" cy=\"-2.69\" rx=\"3.1\" ry=\"3.84\" transform=\"rotate(296 -8.85 -2.69)\" fill=\"url(#fxPetal)\"/><circle cx=\"-5.4\" cy=\"-1\" r=\"1.61\" fill=\"#FFD25A\"/><circle cx=\"-3.17\" cy=\"-1\" r=\"0.37\" fill=\"#C26A2B\"/><circle cx=\"-4.28\" cy=\"0.93\" r=\"0.37\" fill=\"#C26A2B\"/><circle cx=\"-6.52\" cy=\"0.93\" r=\"0.37\" fill=\"#C26A2B\"/><circle cx=\"-7.63\" cy=\"-1\" r=\"0.37\" fill=\"#C26A2B\"/><circle cx=\"-6.52\" cy=\"-2.93\" r=\"0.37\" fill=\"#C26A2B\"/><circle cx=\"-4.28\" cy=\"-2.93\" r=\"0.37\" fill=\"#C26A2B\"/><ellipse cx=\"7.75\" cy=\"-2.16\" rx=\"2.7\" ry=\"3.35\" transform=\"rotate(40 7.75 -2.16)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"8.7\" cy=\"1.65\" rx=\"2.7\" ry=\"3.35\" transform=\"rotate(112 8.7 1.65)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"5.37\" cy=\"3.74\" rx=\"2.7\" ry=\"3.35\" transform=\"rotate(184 5.37 3.74)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"2.35\" cy=\"1.21\" rx=\"2.7\" ry=\"3.35\" transform=\"rotate(256 2.35 1.21)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"3.83\" cy=\"-2.44\" rx=\"2.7\" ry=\"3.35\" transform=\"rotate(328 3.83 -2.44)\" fill=\"url(#fxPetal)\"/><circle cx=\"5.6\" cy=\"0.4\" r=\"1.4\" fill=\"#FFD25A\"/><circle cx=\"7.54\" cy=\"0.4\" r=\"0.32\" fill=\"#C26A2B\"/><circle cx=\"6.57\" cy=\"2.08\" r=\"0.32\" fill=\"#C26A2B\"/><circle cx=\"4.63\" cy=\"2.08\" r=\"0.32\" fill=\"#C26A2B\"/><circle cx=\"3.66\" cy=\"0.4\" r=\"0.32\" fill=\"#C26A2B\"/><circle cx=\"4.63\" cy=\"-1.28\" r=\"0.32\" fill=\"#C26A2B\"/><circle cx=\"6.57\" cy=\"-1.28\" r=\"0.32\" fill=\"#C26A2B\"/><ellipse cx=\"0.89\" cy=\"2.15\" rx=\"2.1\" ry=\"2.6\" transform=\"rotate(20 0.89 2.15)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"2.6\" cy=\"4.69\" rx=\"2.1\" ry=\"2.6\" transform=\"rotate(92 2.6 4.69)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"0.72\" cy=\"7.1\" rx=\"2.1\" ry=\"2.6\" transform=\"rotate(164 0.72 7.1)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-2.16\" cy=\"6.06\" rx=\"2.1\" ry=\"2.6\" transform=\"rotate(236 -2.16 6.06)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-2.05\" cy=\"3\" rx=\"2.1\" ry=\"2.6\" transform=\"rotate(308 -2.05 3)\" fill=\"url(#fxPetal)\"/><circle cx=\"0\" cy=\"4.6\" r=\"1.09\" fill=\"#FFD25A\"/><circle cx=\"1.51\" cy=\"4.6\" r=\"0.25\" fill=\"#C26A2B\"/><circle cx=\"0.76\" cy=\"5.91\" r=\"0.25\" fill=\"#C26A2B\"/><circle cx=\"-0.76\" cy=\"5.91\" r=\"0.25\" fill=\"#C26A2B\"/><circle cx=\"-1.51\" cy=\"4.6\" r=\"0.25\" fill=\"#C26A2B\"/><circle cx=\"-0.76\" cy=\"3.29\" r=\"0.25\" fill=\"#C26A2B\"/><circle cx=\"0.76\" cy=\"3.29\" r=\"0.25\" fill=\"#C26A2B\"/>",
  blossomL:"<path d=\"M0 0V13\" stroke=\"#6E9A5A\" stroke-width=\".8\"/><path transform=\"translate(0 9) rotate(-40)\" d=\"M0 0C2.4 1.75 2.4 4.9 0 7C-2.4 4.9 -2.4 1.75 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(0 9) rotate(-40)\" d=\"M0 0.7V6.16\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"15.03\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(0 0 15.03)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"3.77\" cy=\"17.77\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(72 3.77 17.77)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"2.33\" cy=\"22.21\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(144 2.33 22.21)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-2.33\" cy=\"22.21\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(216 -2.33 22.21)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-3.77\" cy=\"17.77\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(288 -3.77 17.77)\" fill=\"url(#fxPetal)\"/><circle cx=\"0\" cy=\"19\" r=\"1.66\" fill=\"#FFD25A\"/><circle cx=\"2.3\" cy=\"19\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"1.15\" cy=\"21\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"-1.15\" cy=\"21\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"-2.3\" cy=\"19\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"-1.15\" cy=\"17\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"1.15\" cy=\"17\" r=\"0.38\" fill=\"#C26A2B\"/>",
  blossom:"<path d=\"M0 0V4.6\" stroke=\"#6E9A5A\" stroke-width=\".8\"/><ellipse cx=\"0\" cy=\"6.03\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(0 0 6.03)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"3.77\" cy=\"8.77\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(72 3.77 8.77)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"2.33\" cy=\"13.21\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(144 2.33 13.21)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-2.33\" cy=\"13.21\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(216 -2.33 13.21)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"-3.77\" cy=\"8.77\" rx=\"3.2\" ry=\"3.97\" transform=\"rotate(288 -3.77 8.77)\" fill=\"url(#fxPetal)\"/><circle cx=\"0\" cy=\"10\" r=\"1.66\" fill=\"#FFD25A\"/><circle cx=\"2.3\" cy=\"10\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"1.15\" cy=\"12\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"-1.15\" cy=\"12\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"-2.3\" cy=\"10\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"-1.15\" cy=\"8\" r=\"0.38\" fill=\"#C26A2B\"/><circle cx=\"1.15\" cy=\"8\" r=\"0.38\" fill=\"#C26A2B\"/>",
  leaves:"<path transform=\"translate(0 0) rotate(18)\" d=\"M0 0C3.4 2.5 3.4 7 0 10C-3.4 7 -3.4 2.5 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(0 0) rotate(18)\" d=\"M0 1V8.8\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(0 0) rotate(-26)\" d=\"M0 0C2.8 2 2.8 5.6 0 8C-2.8 5.6 -2.8 2 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(0 0) rotate(-26)\" d=\"M0 0.8V7.04\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/>",
  maize:"<path d=\"M0 0V3\" stroke=\"#8B6A3E\" stroke-width=\".9\"/><path transform=\"translate(0 4) rotate(-40)\" d=\"M0 0C3.6 3.25 3.6 9.1 0 13C-3.6 9.1 -3.6 3.25 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(0 4) rotate(-40)\" d=\"M0 1.3V11.44\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(0 4) rotate(40)\" d=\"M0 0C3.6 3.25 3.6 9.1 0 13C-3.6 9.1 -3.6 3.25 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(0 4) rotate(40)\" d=\"M0 1.3V11.44\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path d=\"M0 4C5 7 5.4 17 0 23C-5.4 17-5 7 0 4Z\" fill=\"url(#fxCorn)\"/><ellipse cx=\"-2.1\" cy=\"8\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"8\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"8\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"-2.1\" cy=\"11\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"11\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"11\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"-2.1\" cy=\"14\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"14\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"14\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"-2.1\" cy=\"17\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"17\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"17\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"-2.1\" cy=\"20\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"20\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"20\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><path transform=\"translate(-1.4 5) rotate(-8)\" d=\"M0 0C2.2 2.25 2.2 6.3 0 9C-2.2 6.3 -2.2 2.25 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(-1.4 5) rotate(-8)\" d=\"M0 0.9V7.92\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/>",
  leafpair:"<path transform=\"translate(0 0) rotate(14)\" d=\"M0 0C3.6 2.75 3.6 7.7 0 11C-3.6 7.7 -3.6 2.75 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(0 0) rotate(14)\" d=\"M0 1.1V9.68\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(0 0) rotate(-30)\" d=\"M0 0C3 2.25 3 6.3 0 9C-3 6.3 -3 2.25 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(0 0) rotate(-30)\" d=\"M0 0.9V7.92\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/>",
  hatS:"<g transform=\"translate(0 -3) scale(1 .6) translate(0 3)\"><path d=\"M23-3C24-20 18-34 6-38-4-41-16-36-23-27-26-23-28-18-29.5-12.5L-25.5-11.5C-24-16-21-20-16.5-23-19.5-16-21-9.5-21-3Z\" fill=\"url(#shV)\"/>\n<path d=\"M-16.5-23C-19.5-16-21-9.5-21-3L-14.6-3C-15-10-13.8-17-11-23.6Z\" fill=\"#6E0812\" opacity=\".42\"/>\n<path d=\"M-3-38.6C-8-33-12.4-28-16.5-23\" stroke=\"#7E0A16\" stroke-width=\"1.6\" stroke-linecap=\"round\" fill=\"none\" opacity=\".45\"/>\n<path d=\"M8-34C15-28 18.4-18 19-6\" stroke=\"#FF8A93\" stroke-width=\"1.5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".38\"/>\n<path d=\"M-6-37.6C-14-35.6-20-30.6-24-24\" stroke=\"#FF8A93\" stroke-width=\"1.1\" stroke-linecap=\"round\" fill=\"none\" opacity=\".35\"/>\n</g><path d=\"M-26 -0.5Q-27 -7 -24 -7Q-22.47 -8.34 -20.94 -7.24Q-19.41 -8.56 -17.88 -7.21Q-16.34 -8.11 -14.81 -7.06Q-13.28 -9.27 -11.75 -6.82Q-10.22 -9.06 -8.69 -7.17Q-7.16 -8.75 -5.62 -7.13Q-4.09 -8.25 -2.56 -7.24Q-1.03 -8.31 0.5 -6.74Q2.03 -9.15 3.56 -6.82Q5.09 -9.11 6.62 -7.18Q8.16 -8.44 9.69 -6.92Q11.22 -9.02 12.75 -6.79Q14.28 -9.22 15.81 -7.25Q17.34 -8.84 18.88 -6.9Q20.41 -8.71 21.94 -7.19Q23.47 -8.66 25 -7.25Q28 -7 27.6 -0.5Q28 6 25 6Q23.47 8.29 21.94 6.22Q20.41 7.76 18.88 5.88Q17.34 8.26 15.81 6.04Q14.28 8.22 12.75 6.21Q11.22 7.71 9.69 5.95Q8.16 7.83 6.62 5.96Q5.09 7.24 3.56 5.88Q2.03 8.13 0.5 5.73Q-1.03 7.08 -2.56 6.08Q-4.09 7.4 -5.62 6.02Q-7.16 7.66 -8.69 5.91Q-10.22 8.38 -11.75 5.82Q-13.28 7.58 -14.81 5.82Q-16.34 7.88 -17.88 5.87Q-19.41 7.5 -20.94 6.15Q-22.47 7.46 -24 6.04Q-27 6 -26 -0.5Z\" fill=\"url(#shF)\"/>\n<g stroke=\"#B9C2CE\" stroke-width=\".7\" stroke-linecap=\"round\" fill=\"none\" opacity=\".75\"><path d=\"M-22 -3q1.2-1.4 2.6-.6\"/><path d=\"M-15 4q1.2-1.4 2.6-.6\"/><path d=\"M-9 -4q1.2-1.4 2.6-.6\"/><path d=\"M9 -4q1.2-1.4 2.6-.6\"/><path d=\"M16 3q1.2-1.4 2.6-.6\"/><path d=\"M21 -3q1.2-1.4 2.6-.6\"/><path d=\"M-3 4.6q1.2-1.4 2.6-.6\"/><path d=\"M12 2q1.2-1.4 2.6-.6\"/></g>\n<path d=\"M-26.4 -1.4H27.4V3.2H-26.4Z\" fill=\"url(#shB)\"/><path d=\"M-26.4-1.4H27.4\" stroke=\"#FF8590\" stroke-width=\".6\" opacity=\".7\"/>\n<rect x=\"-14.6\" y=\"-4.6\" width=\"9.6\" height=\"10.8\" rx=\"1.9\" fill=\"url(#shG)\"/><rect x=\"-12.4\" y=\"-2.4\" width=\"5.2\" height=\"6.4\" rx=\"1\" fill=\"url(#shB)\"/><path d=\"M-13.6 .9H-8\" stroke=\"#7A520F\" stroke-width=\"1.1\" stroke-linecap=\"round\"/>\n<path d=\"M13 -2.4L13.82 -0.13L16.23 -0.05L14.33 1.43L15 3.75L13 2.4L11 3.75L11.67 1.43L9.77 -0.05L12.18 -0.13Z\" fill=\"url(#shG)\"/><path d=\"M22.92 -2.35L23.3 -0.27L25.37 0.18L23.5 1.19L23.72 3.3L22.18 1.83L20.24 2.68L21.16 0.77L19.75 -0.81L21.85 -0.52Z\" fill=\"url(#shG)\"/>\n<path d=\"M-2.4-2.6C-1-5 1.6-5 2.2-3.6 3.6-5.6 6.6-4.4 5.6-1.8 7.6-1 7-1.4 7.6.6 5.4 0 4.4 1.6 3.4 3 1.6 1.8.2 2.6-.4.6-2.6.8-3.8 0-2.2-.8Z\" fill=\"#2C7A3F\"/>\n<path d=\"M-.4.4L4.2-2.2\" stroke=\"#1C5A2C\" stroke-width=\".6\"/>\n<circle cx=\"-.6\" cy=\"-1.6\" r=\"1.35\" fill=\"#D21F2E\"/><circle cx=\"1.6\" cy=\"-.6\" r=\"1.25\" fill=\"#E3313F\"/><circle cx=\"-.2\" cy=\".9\" r=\"1.15\" fill=\"#B81424\"/>\n<g stroke=\"#3E8A4E\" stroke-width=\"1\" stroke-linecap=\"round\"><path d=\"M14 -7.6L7.11 -8.82\"/><path d=\"M14 -7.6L7.71 -10.67\"/><path d=\"M14 -7.6L8.8 -12.28\"/><path d=\"M14 -7.6L10.29 -13.54\"/><path d=\"M14 -7.6L12.07 -14.33\"/><path d=\"M14 -7.6L14 -14.6\"/><path d=\"M14 -7.6L15.93 -14.33\"/><path d=\"M14 -7.6L17.71 -13.54\"/><path d=\"M14 -7.6L19.2 -12.28\"/><path d=\"M14 -7.6L20.29 -10.67\"/></g>\n<g stroke=\"#5FAE6E\" stroke-width=\".7\" stroke-linecap=\"round\"><path d=\"M19 -9L14.67 -11.5\"/><path d=\"M19 -9L15.65 -12.72\"/><path d=\"M19 -9L16.97 -13.57\"/><path d=\"M19 -9L18.48 -13.97\"/><path d=\"M19 -9L20.04 -13.89\"/><path d=\"M19 -9L21.5 -13.33\"/><path d=\"M19 -9L22.72 -12.35\"/><path d=\"M19 -9L23.57 -11.03\"/></g>\n<ellipse cx=\"17.4\" cy=\"-8.8\" rx=\"3.3\" ry=\"2.6\" fill=\"#8A5A2B\"/><path d=\"M14.8-10q.65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0M14.3-8.6q.65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0M15-7.2q.65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0\" stroke=\"#5E3A18\" stroke-width=\".5\" fill=\"none\"/><ellipse cx=\"16.4\" cy=\"-10\" rx=\"1.2\" ry=\".6\" fill=\"#B07A44\" opacity=\".7\"/>\n<g transform=\"translate(1.6 4.2)\"><path d=\"M-25.8 -7Q-24.94 -5.79 -26.2 -5.01Q-25.9 -3.59 -27.32 -3.32Q-27.67 -2.01 -29.01 -2.2Q-29.75 -0.72 -31 -1.8Q-32.16 -1.19 -32.99 -2.2Q-34.45 -1.84 -34.68 -3.32Q-36.34 -3.43 -35.8 -5.01Q-36.85 -5.84 -36.2 -7Q-37.11 -8.22 -35.8 -8.99Q-36.21 -10.48 -34.68 -10.68Q-34.3 -11.95 -32.99 -11.8Q-32.2 -13.02 -31 -12.2Q-29.77 -13.19 -29.01 -11.8Q-27.57 -12.13 -27.32 -10.68Q-25.74 -10.51 -26.2 -8.99Q-25.1 -8.17 -25.8 -7Z\" fill=\"url(#shP)\"/>\n<g stroke=\"#B9C2CE\" stroke-width=\".55\" stroke-linecap=\"round\" fill=\"none\" opacity=\".8\"><path d=\"M-33-6q1-1 2 0\"/><path d=\"M-30-3.4q1-1 2 0\"/><path d=\"M-30.6-9.4q1-1 2 0\"/></g></g>",
  hat:"<path d=\"M23-3C24-20 18-34 6-38-4-41-16-36-23-27-26-23-28-18-29.5-12.5L-25.5-11.5C-24-16-21-20-16.5-23-19.5-16-21-9.5-21-3Z\" fill=\"url(#shV)\"/>\n<path d=\"M-16.5-23C-19.5-16-21-9.5-21-3L-14.6-3C-15-10-13.8-17-11-23.6Z\" fill=\"#6E0812\" opacity=\".42\"/>\n<path d=\"M-3-38.6C-8-33-12.4-28-16.5-23\" stroke=\"#7E0A16\" stroke-width=\"1.6\" stroke-linecap=\"round\" fill=\"none\" opacity=\".45\"/>\n<path d=\"M8-34C15-28 18.4-18 19-6\" stroke=\"#FF8A93\" stroke-width=\"1.5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".38\"/>\n<path d=\"M-6-37.6C-14-35.6-20-30.6-24-24\" stroke=\"#FF8A93\" stroke-width=\"1.1\" stroke-linecap=\"round\" fill=\"none\" opacity=\".35\"/>\n<path d=\"M-26 -0.5Q-27 -7 -24 -7Q-22.47 -8.34 -20.94 -7.24Q-19.41 -8.56 -17.88 -7.21Q-16.34 -8.11 -14.81 -7.06Q-13.28 -9.27 -11.75 -6.82Q-10.22 -9.06 -8.69 -7.17Q-7.16 -8.75 -5.62 -7.13Q-4.09 -8.25 -2.56 -7.24Q-1.03 -8.31 0.5 -6.74Q2.03 -9.15 3.56 -6.82Q5.09 -9.11 6.62 -7.18Q8.16 -8.44 9.69 -6.92Q11.22 -9.02 12.75 -6.79Q14.28 -9.22 15.81 -7.25Q17.34 -8.84 18.88 -6.9Q20.41 -8.71 21.94 -7.19Q23.47 -8.66 25 -7.25Q28 -7 27.6 -0.5Q28 6 25 6Q23.47 8.29 21.94 6.22Q20.41 7.76 18.88 5.88Q17.34 8.26 15.81 6.04Q14.28 8.22 12.75 6.21Q11.22 7.71 9.69 5.95Q8.16 7.83 6.62 5.96Q5.09 7.24 3.56 5.88Q2.03 8.13 0.5 5.73Q-1.03 7.08 -2.56 6.08Q-4.09 7.4 -5.62 6.02Q-7.16 7.66 -8.69 5.91Q-10.22 8.38 -11.75 5.82Q-13.28 7.58 -14.81 5.82Q-16.34 7.88 -17.88 5.87Q-19.41 7.5 -20.94 6.15Q-22.47 7.46 -24 6.04Q-27 6 -26 -0.5Z\" fill=\"url(#shF)\"/>\n<g stroke=\"#B9C2CE\" stroke-width=\".7\" stroke-linecap=\"round\" fill=\"none\" opacity=\".75\"><path d=\"M-22 -3q1.2-1.4 2.6-.6\"/><path d=\"M-15 4q1.2-1.4 2.6-.6\"/><path d=\"M-9 -4q1.2-1.4 2.6-.6\"/><path d=\"M9 -4q1.2-1.4 2.6-.6\"/><path d=\"M16 3q1.2-1.4 2.6-.6\"/><path d=\"M21 -3q1.2-1.4 2.6-.6\"/><path d=\"M-3 4.6q1.2-1.4 2.6-.6\"/><path d=\"M12 2q1.2-1.4 2.6-.6\"/></g>\n<path d=\"M-26.4 -1.4H27.4V3.2H-26.4Z\" fill=\"url(#shB)\"/><path d=\"M-26.4-1.4H27.4\" stroke=\"#FF8590\" stroke-width=\".6\" opacity=\".7\"/>\n<rect x=\"-14.6\" y=\"-4.6\" width=\"9.6\" height=\"10.8\" rx=\"1.9\" fill=\"url(#shG)\"/><rect x=\"-12.4\" y=\"-2.4\" width=\"5.2\" height=\"6.4\" rx=\"1\" fill=\"url(#shB)\"/><path d=\"M-13.6 .9H-8\" stroke=\"#7A520F\" stroke-width=\"1.1\" stroke-linecap=\"round\"/>\n<path d=\"M13 -2.4L13.82 -0.13L16.23 -0.05L14.33 1.43L15 3.75L13 2.4L11 3.75L11.67 1.43L9.77 -0.05L12.18 -0.13Z\" fill=\"url(#shG)\"/><path d=\"M22.92 -2.35L23.3 -0.27L25.37 0.18L23.5 1.19L23.72 3.3L22.18 1.83L20.24 2.68L21.16 0.77L19.75 -0.81L21.85 -0.52Z\" fill=\"url(#shG)\"/>\n<path d=\"M-2.4-2.6C-1-5 1.6-5 2.2-3.6 3.6-5.6 6.6-4.4 5.6-1.8 7.6-1 7-1.4 7.6.6 5.4 0 4.4 1.6 3.4 3 1.6 1.8.2 2.6-.4.6-2.6.8-3.8 0-2.2-.8Z\" fill=\"#2C7A3F\"/>\n<path d=\"M-.4.4L4.2-2.2\" stroke=\"#1C5A2C\" stroke-width=\".6\"/>\n<circle cx=\"-.6\" cy=\"-1.6\" r=\"1.35\" fill=\"#D21F2E\"/><circle cx=\"1.6\" cy=\"-.6\" r=\"1.25\" fill=\"#E3313F\"/><circle cx=\"-.2\" cy=\".9\" r=\"1.15\" fill=\"#B81424\"/>\n<g stroke=\"#3E8A4E\" stroke-width=\"1\" stroke-linecap=\"round\"><path d=\"M14 -7.6L7.11 -8.82\"/><path d=\"M14 -7.6L7.71 -10.67\"/><path d=\"M14 -7.6L8.8 -12.28\"/><path d=\"M14 -7.6L10.29 -13.54\"/><path d=\"M14 -7.6L12.07 -14.33\"/><path d=\"M14 -7.6L14 -14.6\"/><path d=\"M14 -7.6L15.93 -14.33\"/><path d=\"M14 -7.6L17.71 -13.54\"/><path d=\"M14 -7.6L19.2 -12.28\"/><path d=\"M14 -7.6L20.29 -10.67\"/></g>\n<g stroke=\"#5FAE6E\" stroke-width=\".7\" stroke-linecap=\"round\"><path d=\"M19 -9L14.67 -11.5\"/><path d=\"M19 -9L15.65 -12.72\"/><path d=\"M19 -9L16.97 -13.57\"/><path d=\"M19 -9L18.48 -13.97\"/><path d=\"M19 -9L20.04 -13.89\"/><path d=\"M19 -9L21.5 -13.33\"/><path d=\"M19 -9L22.72 -12.35\"/><path d=\"M19 -9L23.57 -11.03\"/></g>\n<ellipse cx=\"17.4\" cy=\"-8.8\" rx=\"3.3\" ry=\"2.6\" fill=\"#8A5A2B\"/><path d=\"M14.8-10q.65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0M14.3-8.6q.65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0M15-7.2q.65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0 .65.9 1.3 0\" stroke=\"#5E3A18\" stroke-width=\".5\" fill=\"none\"/><ellipse cx=\"16.4\" cy=\"-10\" rx=\"1.2\" ry=\".6\" fill=\"#B07A44\" opacity=\".7\"/>\n<path d=\"M-25.8 -7Q-24.94 -5.79 -26.2 -5.01Q-25.9 -3.59 -27.32 -3.32Q-27.67 -2.01 -29.01 -2.2Q-29.75 -0.72 -31 -1.8Q-32.16 -1.19 -32.99 -2.2Q-34.45 -1.84 -34.68 -3.32Q-36.34 -3.43 -35.8 -5.01Q-36.85 -5.84 -36.2 -7Q-37.11 -8.22 -35.8 -8.99Q-36.21 -10.48 -34.68 -10.68Q-34.3 -11.95 -32.99 -11.8Q-32.2 -13.02 -31 -12.2Q-29.77 -13.19 -29.01 -11.8Q-27.57 -12.13 -27.32 -10.68Q-25.74 -10.51 -26.2 -8.99Q-25.1 -8.17 -25.8 -7Z\" fill=\"url(#shP)\"/>\n<g stroke=\"#B9C2CE\" stroke-width=\".55\" stroke-linecap=\"round\" fill=\"none\" opacity=\".8\"><path d=\"M-33-6q1-1 2 0\"/><path d=\"M-30-3.4q1-1 2 0\"/><path d=\"M-30.6-9.4q1-1 2 0\"/></g>",
  baubleRib:"<ellipse cx=\"4\" cy=\"1\" rx=\"30\" ry=\"4\" fill=\"#9FB3CF\" opacity=\".35\"/>\n<path d=\"M8-30C30-44 52-6 74-16S96-40 84-36 76-18 98-12 126-20 140-8\" stroke=\"#9E0E1E\" stroke-width=\"5.4\" fill=\"none\" stroke-linecap=\"round\"/>\n<path d=\"M8-30C30-44 52-6 74-16S96-40 84-36 76-18 98-12 126-20 140-8\" stroke=\"#E02A3C\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" transform=\"translate(0 -.5)\"/>\n<path d=\"M8-30C30-44 52-6 74-16S96-40 84-36 76-18 98-12 126-20 140-8\" stroke=\"#FF9AA2\" stroke-width=\".9\" fill=\"none\" opacity=\".5\" transform=\"translate(0 -1.6)\"/>\n<circle cx=\"0\" cy=\"-22\" r=\"22\" fill=\"url(#fxRed)\"/>\n<g fill=\"none\" stroke=\"#F0C75A\" stroke-width=\"1.1\" stroke-linecap=\"round\"><path d=\"M-21.6-24C-14-31-6-17 2-24S16-32 21.6-24\"/><path d=\"M-3.4 -12L-3.7 -10.64L-4.32 -9.43L-5.2 -8.43L-6.28 -7.71L-7.47 -7.29L-8.7 -7.18L-9.88 -7.38L-10.95 -7.87L-11.83 -8.58L-12.49 -9.47L-12.89 -10.46L-13.02 -11.49L-12.89 -12.49L-12.53 -13.4L-11.97 -14.16L-11.26 -14.73L-10.45 -15.09L-9.61 -15.22L-8.8 -15.15L-8.07 -14.88L-7.45 -14.44L-6.98 -13.89L-6.69 -13.27L-6.57 -12.62L-6.62 -12L-6.82 -11.44L-7.14 -10.98L-7.55 -10.64L-8 -10.43L-8.46 -10.35L-8.9 -10.4L-9.28 -10.55L-9.57 -10.78L-9.78 -11.06L-9.88 -11.36L-9.9 -11.65L-9.83 -11.9L-9.7 -12.09L-9.54 -12.21L-9.36 -12.26\"/><path d=\"M13.6 -11L13.37 -12.05L12.91 -12.99L12.26 -13.78L11.46 -14.38L10.56 -14.76L9.62 -14.92L8.7 -14.85L7.84 -14.57L7.09 -14.11L6.5 -13.5L6.07 -12.8L5.83 -12.03L5.79 -11.25L5.92 -10.51L6.22 -9.85L6.65 -9.29L7.18 -8.87L7.78 -8.6L8.4 -8.48L9 -8.52L9.56 -8.69L10.03 -8.98L10.41 -9.35L10.67 -9.79L10.81 -10.25L10.83 -10.71L10.74 -11.14L10.56 -11.51L10.31 -11.8L10.01 -12.01L9.69 -12.13L9.38 -12.15L9.09 -12.11L8.84 -11.99L8.66 -11.83L8.53 -11.64L8.48 -11.45L8.48 -11.26L8.54 -11.11L8.63 -11\"/><path d=\"M9.8 -33L9.62 -33.81L9.28 -34.54L8.8 -35.17L8.2 -35.66L7.53 -36L6.81 -36.17L6.1 -36.19L5.42 -36.05L4.8 -35.77L4.28 -35.37L3.87 -34.88L3.59 -34.33L3.44 -33.74L3.43 -33.16L3.54 -32.61L3.77 -32.12L4.09 -31.7L4.48 -31.38L4.91 -31.16L5.37 -31.05L5.82 -31.04L6.24 -31.14L6.61 -31.32L6.91 -31.56L7.14 -31.86L7.29 -32.18L7.36 -32.51L7.34 -32.83L7.26 -33.12L7.12 -33.36L6.94 -33.56L6.73 -33.69L6.51 -33.76L6.3 -33.77L6.12 -33.73L5.96 -33.65L5.84 -33.54L5.77 -33.42L5.74 -33.29L5.75 -33.18\"/></g>\n<ellipse cx=\"-8\" cy=\"-32\" rx=\"6\" ry=\"3.4\" fill=\"#fff\" opacity=\".38\" transform=\"rotate(-32 -8 -32)\"/>\n<g transform=\"translate(10 -42) rotate(28)\"><rect x=\"-5\" y=\"0\" width=\"10\" height=\"7\" rx=\"1.6\" fill=\"url(#fxGoldH)\"/><path d=\"M-5 2.4h10M-5 4.6h10\" stroke=\"#7A520F\" stroke-width=\".5\" opacity=\".7\"/></g>\n<g transform=\"translate(14 -46) rotate(18) scale(1.15)\"><path d=\"M0 0C-4 -6.4-13.4-9.6-15.6-4.2-17 0-9.4 2.6 0 0Z\" fill=\"url(#fxBowRed)\"/><path d=\"M0 0C4-6.4 13.4-9.6 15.6-4.2 17 0 9.4 2.6 0 0Z\" fill=\"url(#fxBowRed)\"/><path d=\"M-1 1C-2.6 5-5.6 9.4-8.4 13.6L-5.6 12.9-4.8 15.8C-2.6 11.6-.4 6.4 1.4 1.4Z\" fill=\"url(#fxBowRed)\"/><rect x=\"-2.8\" y=\"-2.8\" width=\"5.6\" height=\"5.4\" rx=\"1.6\" fill=\"#B3122A\"/></g>",
  cards:{newyear:"<circle cx=\"97.65\" cy=\"60.41\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"108.57\" cy=\"61.75\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"119.49\" cy=\"63.09\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M87.61 59.18L94.6 60.04\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"95.23\" cy=\"67.75\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"104.81\" cy=\"73.17\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"114.38\" cy=\"78.58\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M86.43 62.77L92.55 66.23\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"90.19\" cy=\"73.6\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"96.96\" cy=\"82.27\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"103.73\" cy=\"90.94\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M83.96 65.63L88.29 71.18\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"83.29\" cy=\"77.08\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"86.23\" cy=\"87.68\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"89.17\" cy=\"98.28\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M80.59 67.33L82.47 74.11\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"75.59\" cy=\"77.65\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"74.25\" cy=\"88.57\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"72.91\" cy=\"99.49\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M76.82 67.61L75.96 74.6\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"68.25\" cy=\"75.23\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"62.83\" cy=\"84.81\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"57.42\" cy=\"94.38\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M73.23 66.43L69.77 72.55\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"62.4\" cy=\"70.19\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"53.73\" cy=\"76.96\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"45.06\" cy=\"83.73\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M70.37 63.96L64.82 68.29\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"58.92\" cy=\"63.29\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"48.32\" cy=\"66.23\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"37.72\" cy=\"69.17\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M68.67 60.59L61.89 62.47\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"58.35\" cy=\"55.59\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"47.43\" cy=\"54.25\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"36.51\" cy=\"52.91\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M68.39 56.82L61.4 55.96\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"60.77\" cy=\"48.25\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"51.19\" cy=\"42.83\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"41.62\" cy=\"37.42\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M69.57 53.23L63.45 49.77\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"65.81\" cy=\"42.4\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"59.04\" cy=\"33.73\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"52.27\" cy=\"25.06\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M72.04 50.37L67.71 44.82\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"72.71\" cy=\"38.92\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"69.77\" cy=\"28.32\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"66.83\" cy=\"17.72\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M75.41 48.67L73.53 41.89\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"80.41\" cy=\"38.35\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"81.75\" cy=\"27.43\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"83.09\" cy=\"16.51\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M79.18 48.39L80.04 41.4\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"87.75\" cy=\"40.77\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"93.17\" cy=\"31.19\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"98.58\" cy=\"21.62\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M82.77 49.57L86.23 43.45\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"93.6\" cy=\"45.81\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"102.27\" cy=\"39.04\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"110.94\" cy=\"32.27\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M85.63 52.04L91.18 47.71\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"97.08\" cy=\"52.71\" r=\"1.14\" fill=\"#F3C64E\" opacity=\"0.55\"/><circle cx=\"107.68\" cy=\"49.77\" r=\"1.8\" fill=\"#F3C64E\" opacity=\"0.7\"/><circle cx=\"118.28\" cy=\"46.83\" r=\"2.47\" fill=\"#F3C64E\" opacity=\"0.85\"/><path d=\"M87.33 55.41L94.11 53.53\" stroke=\"#F3C64E\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"78\" cy=\"58\" r=\"4.4\" fill=\"#fff\" opacity=\".9\"/><circle cx=\"131.83\" cy=\"29.21\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"137.29\" cy=\"29.88\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"142.74\" cy=\"30.55\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M126.8 28.59L130.3 29.02\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"129.91\" cy=\"33.96\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"134.3\" cy=\"37.27\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"138.69\" cy=\"40.58\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M125.87 30.91L128.68 33.03\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"125.87\" cy=\"37.11\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"128.02\" cy=\"42.18\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"130.17\" cy=\"47.24\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M123.89 32.46L125.27 35.7\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"120.79\" cy=\"37.83\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"120.12\" cy=\"43.29\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"119.45\" cy=\"48.74\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M121.41 32.8L120.98 36.3\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"116.04\" cy=\"35.91\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"112.73\" cy=\"40.3\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"109.42\" cy=\"44.69\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M119.09 31.87L116.97 34.68\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"112.89\" cy=\"31.87\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"107.82\" cy=\"34.02\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"102.76\" cy=\"36.17\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M117.54 29.89L114.3 31.27\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"112.17\" cy=\"26.79\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"106.71\" cy=\"26.12\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"101.26\" cy=\"25.45\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M117.2 27.41L113.7 26.98\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"114.09\" cy=\"22.04\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"109.7\" cy=\"18.73\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"105.31\" cy=\"15.42\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M118.13 25.09L115.32 22.97\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"118.13\" cy=\"18.89\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"115.98\" cy=\"13.82\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"113.83\" cy=\"8.76\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M120.11 23.54L118.73 20.3\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"123.21\" cy=\"18.17\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"123.88\" cy=\"12.71\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"124.55\" cy=\"7.26\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M122.59 23.2L123.02 19.7\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"127.96\" cy=\"20.09\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"131.27\" cy=\"15.7\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"134.58\" cy=\"11.31\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M124.91 24.13L127.03 21.32\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"131.11\" cy=\"24.13\" r=\"0.78\" fill=\"#FF7DA8\" opacity=\"0.55\"/><circle cx=\"136.18\" cy=\"21.98\" r=\"1.23\" fill=\"#FF7DA8\" opacity=\"0.7\"/><circle cx=\"141.24\" cy=\"19.83\" r=\"1.69\" fill=\"#FF7DA8\" opacity=\"0.85\"/><path d=\"M126.46 26.11L129.7 24.73\" stroke=\"#FF7DA8\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"122\" cy=\"28\" r=\"2.2\" fill=\"#fff\" opacity=\".9\"/><circle cx=\"38.93\" cy=\"37.1\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"43.9\" cy=\"37.71\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"48.86\" cy=\"38.32\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M34.37 36.54L37.54 36.93\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"37.19\" cy=\"41.42\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"41.18\" cy=\"44.43\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"45.17\" cy=\"47.43\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M33.51 38.65L36.07 40.57\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"33.52\" cy=\"44.28\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"35.47\" cy=\"48.89\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"37.42\" cy=\"53.49\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M31.72 40.05L32.97 43\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"28.9\" cy=\"44.93\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"28.29\" cy=\"49.9\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"27.68\" cy=\"54.86\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M29.46 40.37L29.07 43.54\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"24.58\" cy=\"43.19\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"21.57\" cy=\"47.18\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"18.57\" cy=\"51.17\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M27.35 39.51L25.43 42.07\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"21.72\" cy=\"39.52\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"17.11\" cy=\"41.47\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"12.51\" cy=\"43.42\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M25.95 37.72L23 38.97\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"21.07\" cy=\"34.9\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"16.1\" cy=\"34.29\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"11.14\" cy=\"33.68\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M25.63 35.46L22.46 35.07\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"22.81\" cy=\"30.58\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"18.82\" cy=\"27.57\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"14.83\" cy=\"24.57\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M26.49 33.35L23.93 31.43\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"26.48\" cy=\"27.72\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"24.53\" cy=\"23.11\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"22.58\" cy=\"18.51\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M28.28 31.95L27.03 29\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"31.1\" cy=\"27.07\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"31.71\" cy=\"22.1\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"32.32\" cy=\"17.14\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M30.54 31.63L30.93 28.46\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"35.42\" cy=\"28.81\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"38.43\" cy=\"24.82\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"41.43\" cy=\"20.83\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M32.65 32.49L34.57 29.93\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"38.28\" cy=\"32.48\" r=\"0.72\" fill=\"#6FE3D6\" opacity=\"0.55\"/><circle cx=\"42.89\" cy=\"30.53\" r=\"1.14\" fill=\"#6FE3D6\" opacity=\"0.7\"/><circle cx=\"47.49\" cy=\"28.58\" r=\"1.56\" fill=\"#6FE3D6\" opacity=\"0.85\"/><path d=\"M34.05 34.28L37 33.03\" stroke=\"#6FE3D6\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"30\" cy=\"36\" r=\"2\" fill=\"#fff\" opacity=\".9\"/><circle cx=\"125.15\" cy=\"104.88\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"129.12\" cy=\"105.36\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"133.09\" cy=\"105.85\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M121.49 104.43L124.03 104.74\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"123.27\" cy=\"108.91\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"126.19\" cy=\"111.64\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"129.12\" cy=\"114.37\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M120.57 106.4L122.45 108.15\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"119.37\" cy=\"111.07\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"120.14\" cy=\"114.99\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"120.9\" cy=\"118.92\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M118.67 107.46L119.16 109.97\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"114.96\" cy=\"110.53\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"113.27\" cy=\"114.15\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"111.58\" cy=\"117.78\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M116.51 107.19L115.43 109.51\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"111.7\" cy=\"107.49\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"108.2\" cy=\"109.43\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"104.71\" cy=\"111.37\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M114.92 105.71L112.68 106.95\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"110.85\" cy=\"103.12\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"106.88\" cy=\"102.64\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"102.91\" cy=\"102.15\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M114.51 103.57L111.97 103.26\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"112.73\" cy=\"99.09\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"109.81\" cy=\"96.36\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"106.88\" cy=\"93.63\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M115.43 101.6L113.55 99.85\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"116.63\" cy=\"96.93\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"115.86\" cy=\"93.01\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"115.1\" cy=\"89.08\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M117.33 100.54L116.84 98.03\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"121.04\" cy=\"97.47\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"122.73\" cy=\"93.85\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"124.42\" cy=\"90.22\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M119.49 100.81L120.57 98.49\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"124.3\" cy=\"100.51\" r=\"0.66\" fill=\"#9CC7FF\" opacity=\"0.55\"/><circle cx=\"127.8\" cy=\"98.57\" r=\"1.04\" fill=\"#9CC7FF\" opacity=\"0.7\"/><circle cx=\"131.29\" cy=\"96.63\" r=\"1.43\" fill=\"#9CC7FF\" opacity=\"0.85\"/><path d=\"M121.08 102.29L123.32 101.05\" stroke=\"#9CC7FF\" stroke-width=\"1.1\" stroke-linecap=\"round\" opacity=\".7\"/><circle cx=\"118\" cy=\"104\" r=\"1.6\" fill=\"#fff\" opacity=\".9\"/><path d=\"M24 88L24.85 91.15L28 92L24.85 92.85L24 96L23.15 92.85L20 92L23.15 91.15Z\" fill=\"#FFF1B8\" opacity=\".9\"/><path d=\"M54 115L54.64 117.36L57 118L54.64 118.64L54 121L53.36 118.64L51 118L53.36 117.36Z\" fill=\"#FFF1B8\" opacity=\".9\"/><path d=\"M138 66.6L138.72 69.28L141.4 70L138.72 70.72L138 73.4L137.28 70.72L134.6 70L137.28 69.28Z\" fill=\"#FFF1B8\" opacity=\".9\"/><path d=\"M98 131.4L98.55 133.45L100.6 134L98.55 134.55L98 136.6L97.45 134.55L95.4 134L97.45 133.45Z\" fill=\"#FFF1B8\" opacity=\".9\"/><path d=\"M140 137L140.64 139.36L143 140L140.64 140.64L140 143L139.36 140.64L137 140L139.36 139.36Z\" fill=\"#FFF1B8\" opacity=\".9\"/><rect x=\"20\" y=\"140\" width=\"3\" height=\"1.6\" rx=\".6\" fill=\"#F3C64E\" transform=\"rotate(20 20 140)\"/><rect x=\"36\" y=\"150\" width=\"3\" height=\"1.6\" rx=\".6\" fill=\"#FF7DA8\" transform=\"rotate(-30 36 150)\"/><rect x=\"66\" y=\"146\" width=\"3\" height=\"1.6\" rx=\".6\" fill=\"#6FE3D6\" transform=\"rotate(45 66 146)\"/><rect x=\"88\" y=\"152\" width=\"3\" height=\"1.6\" rx=\".6\" fill=\"#F3C64E\" transform=\"rotate(-10 88 152)\"/><rect x=\"112\" y=\"146\" width=\"3\" height=\"1.6\" rx=\".6\" fill=\"#9CC7FF\" transform=\"rotate(30 112 146)\"/><rect x=\"130\" y=\"152\" width=\"3\" height=\"1.6\" rx=\".6\" fill=\"#FF7DA8\" transform=\"rotate(-40 130 152)\"/><rect x=\"46\" y=\"132\" width=\"3\" height=\"1.6\" rx=\".6\" fill=\"#F3C64E\" transform=\"rotate(60 46 132)\"/>",heart:"<ellipse cx=\"76\" cy=\"150\" rx=\"40\" ry=\"5\" fill=\"#9C0E22\" opacity=\".16\"/><path transform=\"translate(64 88) rotate(-8) scale(36)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"48.88\" cy=\"72.88\" rx=\"8.64\" ry=\"4.68\" transform=\"rotate(-38 48.88 72.88)\" fill=\"#fff\" opacity=\".55\"/><path transform=\"translate(100 112) rotate(12) scale(27)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"88.66\" cy=\"100.66\" rx=\"6.48\" ry=\"3.51\" transform=\"rotate(-38 88.66 100.66)\" fill=\"#fff\" opacity=\".55\"/><path transform=\"translate(72 34) rotate(-6) scale(16)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"65.28\" cy=\"27.28\" rx=\"3.84\" ry=\"2.08\" transform=\"rotate(-38 65.28 27.28)\" fill=\"#fff\" opacity=\".55\"/><path transform=\"translate(28 58) rotate(-14) scale(8)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"24.64\" cy=\"54.64\" rx=\"1.92\" ry=\"1.04\" transform=\"rotate(-38 24.64 54.64)\" fill=\"#fff\" opacity=\".55\"/><path transform=\"translate(122 48) rotate(10) scale(8.5)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"118.43\" cy=\"44.43\" rx=\"2.04\" ry=\"1.1\" transform=\"rotate(-38 118.43 44.43)\" fill=\"#fff\" opacity=\".55\"/><path transform=\"translate(118 76) rotate(6) scale(10)\" d=\"M0 .9C-.55 .55-1 .15-1-.3-1-.62-.75-.85-.45-.85-.24-.85-.08-.73 0-.56 .08-.73 .24-.85 .45-.85 .75-.85 1-.62 1-.3 1 .15 .55 .55 0 .9Z\" fill=\"url(#fxHeart)\"/><ellipse cx=\"113.8\" cy=\"71.8\" rx=\"2.4\" ry=\"1.3\" transform=\"rotate(-38 113.8 71.8)\" fill=\"#fff\" opacity=\".55\"/>",ghana:"<rect x=\"20.4\" y=\"10\" width=\"3.2\" height=\"146\" rx=\"1.6\" fill=\"url(#fxGold)\"/><circle cx=\"22\" cy=\"9\" r=\"3.6\" fill=\"url(#fxGoldR)\"/><path d=\"M23.5 14L27.71 14.24L31.93 14.71L36.14 15.28L40.36 15.87L44.57 16.39L48.79 16.78L53 16.96L57.21 16.91L61.43 16.59L65.64 16.01L69.86 15.19L74.07 14.19L78.29 13.07L82.5 11.9L86.71 10.79L90.93 9.82L95.14 9.08L99.36 8.64L103.57 8.55L107.79 8.85L112 9.52L116.21 10.55L120.43 11.88L124.64 13.43L128.86 15.1L133.07 16.77L137.29 18.33L141.5 19.66L141.5 45L137.29 43.66L133.07 42.1L128.86 40.43L124.64 38.76L120.43 37.21L116.21 35.88L112 34.85L107.79 34.18L103.57 33.89L99.36 33.98L95.14 34.42L90.93 35.16L86.71 36.13L82.5 37.24L78.29 38.4L74.07 39.52L69.86 40.53L65.64 41.34L61.43 41.92L57.21 42.24L53 42.3L48.79 42.11L44.57 41.73L40.36 41.2L36.14 40.61L31.93 40.04L27.71 39.58L23.5 39.33Z\" fill=\"#CE1126\"/><path d=\"M23.5 39.33L27.71 39.58L31.93 40.04L36.14 40.61L40.36 41.2L44.57 41.73L48.79 42.11L53 42.3L57.21 42.24L61.43 41.92L65.64 41.34L69.86 40.53L74.07 39.52L78.29 38.4L82.5 37.24L86.71 36.13L90.93 35.16L95.14 34.42L99.36 33.98L103.57 33.89L107.79 34.18L112 34.85L116.21 35.88L120.43 37.21L124.64 38.76L128.86 40.43L133.07 42.1L137.29 43.66L141.5 45L141.5 70.33L137.29 69L133.07 67.44L128.86 65.76L124.64 64.09L120.43 62.55L116.21 61.22L112 60.19L107.79 59.51L103.57 59.22L99.36 59.31L95.14 59.75L90.93 60.49L86.71 61.46L82.5 62.57L78.29 63.73L74.07 64.86L69.86 65.86L65.64 66.67L61.43 67.25L57.21 67.57L53 67.63L48.79 67.44L44.57 67.06L40.36 66.54L36.14 65.95L31.93 65.38L27.71 64.91L23.5 64.67Z\" fill=\"#FCD116\"/><path d=\"M23.5 64.67L27.71 64.91L31.93 65.38L36.14 65.95L40.36 66.54L44.57 67.06L48.79 67.44L53 67.63L57.21 67.57L61.43 67.25L65.64 66.67L69.86 65.86L74.07 64.86L78.29 63.73L82.5 62.57L86.71 61.46L90.93 60.49L95.14 59.75L99.36 59.31L103.57 59.22L107.79 59.51L112 60.19L116.21 61.22L120.43 62.55L124.64 64.09L128.86 65.76L133.07 67.44L137.29 69L141.5 70.33L141.5 95.66L137.29 94.33L133.07 92.77L128.86 91.1L124.64 89.43L120.43 87.88L116.21 86.55L112 85.52L107.79 84.85L103.57 84.55L99.36 84.64L95.14 85.08L90.93 85.82L86.71 86.79L82.5 87.9L78.29 89.07L74.07 90.19L69.86 91.19L65.64 92.01L61.43 92.59L57.21 92.91L53 92.96L48.79 92.78L44.57 92.39L40.36 91.87L36.14 91.28L31.93 90.71L27.71 90.24L23.5 90Z\" fill=\"#006B3F\"/><path d=\"M82.5 36.98L85.54 45.72L94.79 45.91L87.42 51.5L90.09 60.36L82.5 55.07L74.91 60.36L77.58 51.5L70.21 45.91L79.46 45.72Z\" fill=\"#111\"/><linearGradient id=\"fxFoldc\" x1=\"0\" x2=\"1\" y1=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\"0.22\"/><stop offset=\"0.05\" stop-color=\"#fff\" stop-opacity=\"0.21\"/><stop offset=\"0.1\" stop-color=\"#fff\" stop-opacity=\"0.17\"/><stop offset=\"0.15\" stop-color=\"#fff\" stop-opacity=\"0.1\"/><stop offset=\"0.2\" stop-color=\"#fff\" stop-opacity=\"0.03\"/><stop offset=\"0.25\" stop-color=\"#000\" stop-opacity=\"0.05\"/><stop offset=\"0.3\" stop-color=\"#000\" stop-opacity=\"0.12\"/><stop offset=\"0.35\" stop-color=\"#000\" stop-opacity=\"0.18\"/><stop offset=\"0.4\" stop-color=\"#000\" stop-opacity=\"0.21\"/><stop offset=\"0.45\" stop-color=\"#000\" stop-opacity=\"0.22\"/><stop offset=\"0.5\" stop-color=\"#000\" stop-opacity=\"0.2\"/><stop offset=\"0.55\" stop-color=\"#000\" stop-opacity=\"0.15\"/><stop offset=\"0.6\" stop-color=\"#000\" stop-opacity=\"0.08\"/><stop offset=\"0.65\" stop-color=\"#000\" stop-opacity=\"0\"/><stop offset=\"0.7\" stop-color=\"#fff\" stop-opacity=\"0.07\"/><stop offset=\"0.75\" stop-color=\"#fff\" stop-opacity=\"0.14\"/><stop offset=\"0.8\" stop-color=\"#fff\" stop-opacity=\"0.19\"/><stop offset=\"0.85\" stop-color=\"#fff\" stop-opacity=\"0.22\"/><stop offset=\"0.9\" stop-color=\"#fff\" stop-opacity=\"0.21\"/><stop offset=\"0.95\" stop-color=\"#fff\" stop-opacity=\"0.18\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0.13\"/></linearGradient><path d=\"M23.5 14L27.71 14.24L31.93 14.71L36.14 15.28L40.36 15.87L44.57 16.39L48.79 16.78L53 16.96L57.21 16.91L61.43 16.59L65.64 16.01L69.86 15.19L74.07 14.19L78.29 13.07L82.5 11.9L86.71 10.79L90.93 9.82L95.14 9.08L99.36 8.64L103.57 8.55L107.79 8.85L112 9.52L116.21 10.55L120.43 11.88L124.64 13.43L128.86 15.1L133.07 16.77L137.29 18.33L141.5 19.66L141.5 95.66L137.29 94.33L133.07 92.77L128.86 91.1L124.64 89.43L120.43 87.88L116.21 86.55L112 85.52L107.79 84.85L103.57 84.55L99.36 84.64L95.14 85.08L90.93 85.82L86.71 86.79L82.5 87.9L78.29 89.07L74.07 90.19L69.86 91.19L65.64 92.01L61.43 92.59L57.21 92.91L53 92.96L48.79 92.78L44.57 92.39L40.36 91.87L36.14 91.28L31.93 90.71L27.71 90.24L23.5 90Z\" fill=\"url(#fxFoldc)\"/><ellipse cx=\"24\" cy=\"156\" rx=\"12\" ry=\"2.6\" fill=\"#000\" opacity=\".12\"/>",islamic:"<path d=\"M99.08 18.02A34 34 0 1 0 130.5 62A27.2 27.2 0 1 1 99.08 18.02Z\" fill=\"url(#fxGold)\"/><path d=\"M124 20L125.94 25.33L131.61 25.53L127.14 29.02L128.7 34.47L124 31.3L119.3 34.47L120.86 29.02L116.39 25.53L122.06 25.33Z\" fill=\"#FFE58F\"/><g transform=\"translate(34 0) scale(1.9)\"><path d=\"M0 0V10\" stroke=\"#C99A3A\" stroke-width=\".8\"/><circle cx=\"0\" cy=\"22\" r=\"13\" fill=\"url(#fxGlow)\"/><circle cx=\"0\" cy=\"11.3\" r=\"1.3\" fill=\"none\" stroke=\"#C99A3A\" stroke-width=\".8\"/><path d=\"M-3 15.4Q0 11.4 3 15.4Z\" fill=\"url(#fxGold)\"/><path d=\"M-5 15.4H5L4.2 17H-4.2Z\" fill=\"#B88A2A\"/><path d=\"M-4.2 17H4.2L5.6 23L4 29H-4L-5.6 23Z\" fill=\"url(#fxGlass)\"/><path d=\"M-4.2 17H4.2L5.6 23L4 29H-4L-5.6 23ZM0 17V29M-5.6 23H5.6\" fill=\"none\" stroke=\"#9A6A16\" stroke-width=\".7\" stroke-linejoin=\"round\"/><path d=\"M-4 29H4L3 31H-3Z\" fill=\"#B88A2A\"/><path d=\"M-1.4 31H1.4L0 33.6Z\" fill=\"url(#fxGold)\"/></g><g transform=\"translate(62 0) scale(1.45)\"><path d=\"M0 0V30\" stroke=\"#C99A3A\" stroke-width=\".8\"/><circle cx=\"0\" cy=\"42\" r=\"13\" fill=\"url(#fxGlow)\"/><circle cx=\"0\" cy=\"31.3\" r=\"1.3\" fill=\"none\" stroke=\"#C99A3A\" stroke-width=\".8\"/><path d=\"M-3 35.4Q0 31.4 3 35.4Z\" fill=\"url(#fxGold)\"/><path d=\"M-5 35.4H5L4.2 37H-4.2Z\" fill=\"#B88A2A\"/><path d=\"M-4.2 37H4.2L5.6 43L4 49H-4L-5.6 43Z\" fill=\"url(#fxGlass)\"/><path d=\"M-4.2 37H4.2L5.6 43L4 49H-4L-5.6 43ZM0 37V49M-5.6 43H5.6\" fill=\"none\" stroke=\"#9A6A16\" stroke-width=\".7\" stroke-linejoin=\"round\"/><path d=\"M-4 49H4L3 51H-3Z\" fill=\"#B88A2A\"/><path d=\"M-1.4 51H1.4L0 53.6Z\" fill=\"url(#fxGold)\"/></g><path d=\"M128 88.6L128.8 90.9L131.23 90.95L129.29 92.42L130 94.75L128 93.36L126 94.75L126.71 92.42L124.77 90.95L127.2 90.9Z\" fill=\"#FFF1B8\" opacity=\"0.8\"/><path d=\"M102 115.6L102.56 117.22L104.28 117.26L102.91 118.3L103.41 119.94L102 118.96L100.59 119.94L101.09 118.3L99.72 117.26L101.44 117.22Z\" fill=\"#FFF1B8\" opacity=\"0.6\"/><path d=\"M138 127.2L138.66 129.09L140.66 129.13L139.07 130.35L139.65 132.27L138 131.12L136.35 132.27L136.93 130.35L135.34 129.13L137.34 129.09Z\" fill=\"#FFF1B8\" opacity=\"0.7\"/><path d=\"M84 138L84.47 139.35L85.9 139.38L84.76 140.25L85.18 141.62L84 140.8L82.82 141.62L83.24 140.25L82.1 139.38L83.53 139.35Z\" fill=\"#FFF1B8\" opacity=\"0.5\"/><path d=\"M16 117.6L16.56 119.22L18.28 119.26L16.91 120.3L17.41 121.94L16 120.96L14.59 121.94L15.09 120.3L13.72 119.26L15.44 119.22Z\" fill=\"#FFF1B8\" opacity=\"0.6\"/>",spring:"<path d=\"M10 150C40 128 62 104 82 78S118 34 140 18\" stroke=\"#7A5232\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M62 104C70 112 84 116 98 114M96 62C104 70 118 72 130 66M44 124C40 112 42 102 50 94\" stroke=\"#7A5232\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"/><path transform=\"translate(98 114) rotate(-110)\" d=\"M0 0C4.6 3.5 4.6 9.8 0 14C-4.6 9.8 -4.6 3.5 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(98 114) rotate(-110)\" d=\"M0 1.4V12.32\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(130 66) rotate(-120)\" d=\"M0 0C4 3 4 8.4 0 12C-4 8.4 -4 3 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(130 66) rotate(-120)\" d=\"M0 1.2V10.56\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(50 94) rotate(160)\" d=\"M0 0C4 3 4 8.4 0 12C-4 8.4 -4 3 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(50 94) rotate(160)\" d=\"M0 1.2V10.56\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(82 78) rotate(40)\" d=\"M0 0C4 3 4 8.4 0 12C-4 8.4 -4 3 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(82 78) rotate(40)\" d=\"M0 1.2V10.56\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><ellipse cx=\"140\" cy=\"11.8\" rx=\"5\" ry=\"6.2\" transform=\"rotate(0 140 11.8)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"145.9\" cy=\"16.08\" rx=\"5\" ry=\"6.2\" transform=\"rotate(72 145.9 16.08)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"143.64\" cy=\"23.02\" rx=\"5\" ry=\"6.2\" transform=\"rotate(144 143.64 23.02)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"136.36\" cy=\"23.02\" rx=\"5\" ry=\"6.2\" transform=\"rotate(216 136.36 23.02)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"134.1\" cy=\"16.08\" rx=\"5\" ry=\"6.2\" transform=\"rotate(288 134.1 16.08)\" fill=\"url(#fxPetal)\"/><circle cx=\"140\" cy=\"18\" r=\"2.6\" fill=\"#FFD25A\"/><circle cx=\"143.6\" cy=\"18\" r=\"0.6\" fill=\"#C26A2B\"/><circle cx=\"141.8\" cy=\"21.12\" r=\"0.6\" fill=\"#C26A2B\"/><circle cx=\"138.2\" cy=\"21.12\" r=\"0.6\" fill=\"#C26A2B\"/><circle cx=\"136.4\" cy=\"18\" r=\"0.6\" fill=\"#C26A2B\"/><circle cx=\"138.2\" cy=\"14.88\" r=\"0.6\" fill=\"#C26A2B\"/><circle cx=\"141.8\" cy=\"14.88\" r=\"0.6\" fill=\"#C26A2B\"/><ellipse cx=\"120.54\" cy=\"33.01\" rx=\"6\" ry=\"7.44\" transform=\"rotate(20 120.54 33.01)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"125.44\" cy=\"40.26\" rx=\"6\" ry=\"7.44\" transform=\"rotate(92 125.44 40.26)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"120.05\" cy=\"47.15\" rx=\"6\" ry=\"7.44\" transform=\"rotate(164 120.05 47.15)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"111.83\" cy=\"44.16\" rx=\"6\" ry=\"7.44\" transform=\"rotate(236 111.83 44.16)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"112.14\" cy=\"35.42\" rx=\"6\" ry=\"7.44\" transform=\"rotate(308 112.14 35.42)\" fill=\"url(#fxPetal)\"/><circle cx=\"118\" cy=\"40\" r=\"3.12\" fill=\"#FFD25A\"/><circle cx=\"122.32\" cy=\"40\" r=\"0.72\" fill=\"#C26A2B\"/><circle cx=\"120.16\" cy=\"43.74\" r=\"0.72\" fill=\"#C26A2B\"/><circle cx=\"115.84\" cy=\"43.74\" r=\"0.72\" fill=\"#C26A2B\"/><circle cx=\"113.68\" cy=\"40\" r=\"0.72\" fill=\"#C26A2B\"/><circle cx=\"115.84\" cy=\"36.26\" r=\"0.72\" fill=\"#C26A2B\"/><circle cx=\"120.16\" cy=\"36.26\" r=\"0.72\" fill=\"#C26A2B\"/><ellipse cx=\"101.22\" cy=\"57.62\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(50 101.22 57.62)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"101.78\" cy=\"65.61\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(122 101.78 65.61)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"94.35\" cy=\"68.62\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(194 94.35 68.62)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"89.2\" cy=\"62.48\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(266 89.2 62.48)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"93.45\" cy=\"55.68\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(338 93.45 55.68)\" fill=\"url(#fxPetal)\"/><circle cx=\"96\" cy=\"62\" r=\"2.86\" fill=\"#FFD25A\"/><circle cx=\"99.96\" cy=\"62\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"97.98\" cy=\"65.43\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"94.02\" cy=\"65.43\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"92.04\" cy=\"62\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"94.02\" cy=\"58.57\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"97.98\" cy=\"58.57\" r=\"0.66\" fill=\"#C26A2B\"/><ellipse cx=\"77.4\" cy=\"78.06\" rx=\"6.5\" ry=\"8.06\" transform=\"rotate(10 77.4 78.06)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"83.98\" cy=\"84.88\" rx=\"6.5\" ry=\"8.06\" transform=\"rotate(82 83.98 84.88)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"79.53\" cy=\"93.24\" rx=\"6.5\" ry=\"8.06\" transform=\"rotate(154 79.53 93.24)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"70.2\" cy=\"91.6\" rx=\"6.5\" ry=\"8.06\" transform=\"rotate(226 70.2 91.6)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"68.88\" cy=\"82.22\" rx=\"6.5\" ry=\"8.06\" transform=\"rotate(298 68.88 82.22)\" fill=\"url(#fxPetal)\"/><circle cx=\"76\" cy=\"86\" r=\"3.38\" fill=\"#FFD25A\"/><circle cx=\"80.68\" cy=\"86\" r=\"0.78\" fill=\"#C26A2B\"/><circle cx=\"78.34\" cy=\"90.05\" r=\"0.78\" fill=\"#C26A2B\"/><circle cx=\"73.66\" cy=\"90.05\" r=\"0.78\" fill=\"#C26A2B\"/><circle cx=\"71.32\" cy=\"86\" r=\"0.78\" fill=\"#C26A2B\"/><circle cx=\"73.66\" cy=\"81.95\" r=\"0.78\" fill=\"#C26A2B\"/><circle cx=\"78.34\" cy=\"81.95\" r=\"0.78\" fill=\"#C26A2B\"/><ellipse cx=\"57.41\" cy=\"102.09\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(30 57.41 102.09)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"60.67\" cy=\"109.42\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(102 60.67 109.42)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"54.71\" cy=\"114.78\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(174 54.71 114.78)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"47.77\" cy=\"110.77\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(246 47.77 110.77)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"49.44\" cy=\"102.93\" rx=\"5.5\" ry=\"6.82\" transform=\"rotate(318 49.44 102.93)\" fill=\"url(#fxPetal)\"/><circle cx=\"54\" cy=\"108\" r=\"2.86\" fill=\"#FFD25A\"/><circle cx=\"57.96\" cy=\"108\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"55.98\" cy=\"111.43\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"52.02\" cy=\"111.43\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"50.04\" cy=\"108\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"52.02\" cy=\"104.57\" r=\"0.66\" fill=\"#C26A2B\"/><circle cx=\"55.98\" cy=\"104.57\" r=\"0.66\" fill=\"#C26A2B\"/><ellipse cx=\"99.44\" cy=\"108.61\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(15 99.44 108.61)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"103.57\" cy=\"113.71\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(87 103.57 113.71)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"100\" cy=\"119.21\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(159 100 119.21)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"93.66\" cy=\"117.51\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(231 93.66 117.51)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"93.32\" cy=\"110.96\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(303 93.32 110.96)\" fill=\"url(#fxPetal)\"/><circle cx=\"98\" cy=\"114\" r=\"2.34\" fill=\"#FFD25A\"/><circle cx=\"101.24\" cy=\"114\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"99.62\" cy=\"116.81\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"96.38\" cy=\"116.81\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"94.76\" cy=\"114\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"96.38\" cy=\"111.19\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"99.62\" cy=\"111.19\" r=\"0.54\" fill=\"#C26A2B\"/><ellipse cx=\"133.59\" cy=\"61.73\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(40 133.59 61.73)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"135.17\" cy=\"68.09\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(112 135.17 68.09)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"129.61\" cy=\"71.57\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(184 129.61 71.57)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"124.59\" cy=\"67.35\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(256 124.59 67.35)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"127.04\" cy=\"61.27\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(328 127.04 61.27)\" fill=\"url(#fxPetal)\"/><circle cx=\"130\" cy=\"66\" r=\"2.34\" fill=\"#FFD25A\"/><circle cx=\"133.24\" cy=\"66\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"131.62\" cy=\"68.81\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"128.38\" cy=\"68.81\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"126.76\" cy=\"66\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"128.38\" cy=\"63.19\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"131.62\" cy=\"63.19\" r=\"0.54\" fill=\"#C26A2B\"/><ellipse cx=\"44\" cy=\"119.04\" rx=\"4\" ry=\"4.96\" transform=\"rotate(0 44 119.04)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"48.72\" cy=\"122.47\" rx=\"4\" ry=\"4.96\" transform=\"rotate(72 48.72 122.47)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"46.92\" cy=\"128.01\" rx=\"4\" ry=\"4.96\" transform=\"rotate(144 46.92 128.01)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"41.08\" cy=\"128.01\" rx=\"4\" ry=\"4.96\" transform=\"rotate(216 41.08 128.01)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"39.28\" cy=\"122.47\" rx=\"4\" ry=\"4.96\" transform=\"rotate(288 39.28 122.47)\" fill=\"url(#fxPetal)\"/><circle cx=\"44\" cy=\"124\" r=\"2.08\" fill=\"#FFD25A\"/><circle cx=\"46.88\" cy=\"124\" r=\"0.48\" fill=\"#C26A2B\"/><circle cx=\"45.44\" cy=\"126.49\" r=\"0.48\" fill=\"#C26A2B\"/><circle cx=\"42.56\" cy=\"126.49\" r=\"0.48\" fill=\"#C26A2B\"/><circle cx=\"41.12\" cy=\"124\" r=\"0.48\" fill=\"#C26A2B\"/><circle cx=\"42.56\" cy=\"121.51\" r=\"0.48\" fill=\"#C26A2B\"/><circle cx=\"45.44\" cy=\"121.51\" r=\"0.48\" fill=\"#C26A2B\"/><ellipse cx=\"32.36\" cy=\"132.94\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(25 32.36 132.94)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"35.54\" cy=\"138.68\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(97 35.54 138.68)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"31.06\" cy=\"143.48\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(169 31.06 143.48)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"25.12\" cy=\"140.71\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(241 25.12 140.71)\" fill=\"url(#fxPetal)\"/><ellipse cx=\"25.92\" cy=\"134.19\" rx=\"4.5\" ry=\"5.58\" transform=\"rotate(313 25.92 134.19)\" fill=\"url(#fxPetal)\"/><circle cx=\"30\" cy=\"138\" r=\"2.34\" fill=\"#FFD25A\"/><circle cx=\"33.24\" cy=\"138\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"31.62\" cy=\"140.81\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"28.38\" cy=\"140.81\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"26.76\" cy=\"138\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"28.38\" cy=\"135.19\" r=\"0.54\" fill=\"#C26A2B\"/><circle cx=\"31.62\" cy=\"135.19\" r=\"0.54\" fill=\"#C26A2B\"/><ellipse cx=\"30\" cy=\"40\" rx=\"2.6\" ry=\"4\" transform=\"rotate(30 30 40)\" fill=\"#F59DBA\" opacity=\".8\"/><ellipse cx=\"52\" cy=\"22\" rx=\"2.6\" ry=\"4\" transform=\"rotate(-20 52 22)\" fill=\"#F59DBA\" opacity=\".8\"/><ellipse cx=\"120\" cy=\"120\" rx=\"2.6\" ry=\"4\" transform=\"rotate(60 120 120)\" fill=\"#F59DBA\" opacity=\".8\"/><ellipse cx=\"140\" cy=\"100\" rx=\"2.6\" ry=\"4\" transform=\"rotate(10 140 100)\" fill=\"#F59DBA\" opacity=\".8\"/><ellipse cx=\"104\" cy=\"146\" rx=\"2.6\" ry=\"4\" transform=\"rotate(-40 104 146)\" fill=\"#F59DBA\" opacity=\".8\"/>",palm:"<path d=\"M40 156Q60 60 120 18\" stroke=\"#2E7D4A\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"/><path transform=\"translate(45.62 132.84) rotate(-102.3518007345516)\" d=\"M0 0C3.85 6.01 3.85 16.84 0 24.05C-3.85 16.84 -3.85 6.01 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(45.62 132.84) rotate(-102.3518007345516)\" d=\"M0 2.41V21.16\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(45.62 132.84) rotate(-226.3518007345516)\" d=\"M0 0C3.85 6.01 3.85 16.84 0 24.05C-3.85 16.84 -3.85 6.01 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(45.62 132.84) rotate(-226.3518007345516)\" d=\"M0 2.41V21.16\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(48.91 121.9) rotate(-100.24322469843696)\" d=\"M0 0C3.69 5.77 3.69 16.15 0 23.07C-3.69 16.15 -3.69 5.77 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(48.91 121.9) rotate(-100.24322469843696)\" d=\"M0 2.31V20.31\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(48.91 121.9) rotate(-224.24322469843696)\" d=\"M0 0C3.69 5.77 3.69 16.15 0 23.07C-3.69 16.15 -3.69 5.77 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(48.91 121.9) rotate(-224.24322469843696)\" d=\"M0 2.31V20.31\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(52.5 111.38) rotate(-98.01689347810003)\" d=\"M0 0C3.54 5.52 3.54 15.47 0 22.1C-3.54 15.47 -3.54 5.52 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(52.5 111.38) rotate(-98.01689347810003)\" d=\"M0 2.21V19.45\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(52.5 111.38) rotate(-222.01689347810003)\" d=\"M0 0C3.54 5.52 3.54 15.47 0 22.1C-3.54 15.47 -3.54 5.52 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(52.5 111.38) rotate(-222.01689347810003)\" d=\"M0 2.21V19.45\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(56.41 101.27) rotate(-95.66996060133053)\" d=\"M0 0C3.38 5.28 3.38 14.79 0 21.12C-3.38 14.79 -3.38 5.28 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(56.41 101.27) rotate(-95.66996060133053)\" d=\"M0 2.11V18.59\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(56.41 101.27) rotate(-219.66996060133053)\" d=\"M0 0C3.38 5.28 3.38 14.79 0 21.12C-3.38 14.79 -3.38 5.28 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(56.41 101.27) rotate(-219.66996060133053)\" d=\"M0 2.11V18.59\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(60.62 91.59) rotate(-93.20088128671603)\" d=\"M0 0C3.22 5.04 3.22 14.11 0 20.15C-3.22 14.11 -3.22 5.04 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(60.62 91.59) rotate(-93.20088128671603)\" d=\"M0 2.02V17.73\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(60.62 91.59) rotate(-217.20088128671603)\" d=\"M0 0C3.22 5.04 3.22 14.11 0 20.15C-3.22 14.11 -3.22 5.04 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(60.62 91.59) rotate(-217.20088128671603)\" d=\"M0 2.02V17.73\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(65.16 82.34) rotate(-90.60975802996717)\" d=\"M0 0C3.07 4.79 3.07 13.42 0 19.18C-3.07 13.42 -3.07 4.79 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(65.16 82.34) rotate(-90.60975802996717)\" d=\"M0 1.92V16.87\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(65.16 82.34) rotate(-214.60975802996717)\" d=\"M0 0C3.07 4.79 3.07 13.42 0 19.18C-3.07 13.42 -3.07 4.79 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(65.16 82.34) rotate(-214.60975802996717)\" d=\"M0 1.92V16.87\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(70 73.5) rotate(-87.89869543440031)\" d=\"M0 0C2.91 4.55 2.91 12.74 0 18.2C-2.91 12.74 -2.91 4.55 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(70 73.5) rotate(-87.89869543440031)\" d=\"M0 1.82V16.02\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(70 73.5) rotate(-211.8986954344003)\" d=\"M0 0C2.91 4.55 2.91 12.74 0 18.2C-2.91 12.74 -2.91 4.55 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(70 73.5) rotate(-211.8986954344003)\" d=\"M0 1.82V16.02\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(75.16 65.09) rotate(-85.07213734683586)\" d=\"M0 0C2.76 4.31 2.76 12.06 0 17.23C-2.76 12.06 -2.76 4.31 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(75.16 65.09) rotate(-85.07213734683586)\" d=\"M0 1.72V15.16\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(75.16 65.09) rotate(-209.07213734683586)\" d=\"M0 0C2.76 4.31 2.76 12.06 0 17.23C-2.76 12.06 -2.76 4.31 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(75.16 65.09) rotate(-209.07213734683586)\" d=\"M0 1.72V15.16\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(80.62 57.09) rotate(-82.13715101413871)\" d=\"M0 0C2.6 4.06 2.6 11.38 0 16.25C-2.6 11.38 -2.6 4.06 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(80.62 57.09) rotate(-82.13715101413871)\" d=\"M0 1.62V14.3\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(80.62 57.09) rotate(-206.1371510141387)\" d=\"M0 0C2.6 4.06 2.6 11.38 0 16.25C-2.6 11.38 -2.6 4.06 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(80.62 57.09) rotate(-206.1371510141387)\" d=\"M0 1.62V14.3\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(86.41 49.52) rotate(-79.10361696849048)\" d=\"M0 0C2.44 3.82 2.44 10.69 0 15.28C-2.44 10.69 -2.44 3.82 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(86.41 49.52) rotate(-79.10361696849048)\" d=\"M0 1.53V13.44\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(86.41 49.52) rotate(-203.10361696849048)\" d=\"M0 0C2.44 3.82 2.44 10.69 0 15.28C-2.44 10.69 -2.44 3.82 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(86.41 49.52) rotate(-203.10361696849048)\" d=\"M0 1.53V13.44\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(92.5 42.38) rotate(-75.98428214359336)\" d=\"M0 0C2.29 3.58 2.29 10.01 0 14.3C-2.29 10.01 -2.29 3.58 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(92.5 42.38) rotate(-75.98428214359336)\" d=\"M0 1.43V12.58\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(92.5 42.38) rotate(-199.98428214359336)\" d=\"M0 0C2.29 3.58 2.29 10.01 0 14.3C-2.29 10.01 -2.29 3.58 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(92.5 42.38) rotate(-199.98428214359336)\" d=\"M0 1.43V12.58\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(98.91 35.65) rotate(-72.79463966250512)\" d=\"M0 0C2.13 3.33 2.13 9.33 0 13.32C-2.13 9.33 -2.13 3.33 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(98.91 35.65) rotate(-72.79463966250512)\" d=\"M0 1.33V11.73\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(98.91 35.65) rotate(-196.79463966250512)\" d=\"M0 0C2.13 3.33 2.13 9.33 0 13.32C-2.13 9.33 -2.13 3.33 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(98.91 35.65) rotate(-196.79463966250512)\" d=\"M0 1.33V11.73\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(105.62 29.34) rotate(-69.55261314813481)\" d=\"M0 0C1.98 3.09 1.98 8.64 0 12.35C-1.98 8.64 -1.98 3.09 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(105.62 29.34) rotate(-69.55261314813481)\" d=\"M0 1.24V10.87\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(105.62 29.34) rotate(-193.5526131481348)\" d=\"M0 0C1.98 3.09 1.98 8.64 0 12.35C-1.98 8.64 -1.98 3.09 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(105.62 29.34) rotate(-193.5526131481348)\" d=\"M0 1.24V10.87\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(112.66 23.46) rotate(-66.27804565005226)\" d=\"M0 0C1.82 2.84 1.82 7.96 0 11.38C-1.82 7.96 -1.82 2.84 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(112.66 23.46) rotate(-66.27804565005226)\" d=\"M0 1.14V10.01\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(112.66 23.46) rotate(-190.27804565005226)\" d=\"M0 0C1.82 2.84 1.82 7.96 0 11.38C-1.82 7.96 -1.82 2.84 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(112.66 23.46) rotate(-190.27804565005226)\" d=\"M0 1.14V10.01\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path d=\"M110 156Q98 70 30 24\" stroke=\"#2E7D4A\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"/><path transform=\"translate(105.8 133.78) rotate(-131.56734849193924)\" d=\"M0 0C3.53 5.52 3.53 15.46 0 22.08C-3.53 15.46 -3.53 5.52 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(105.8 133.78) rotate(-131.56734849193924)\" d=\"M0 2.21V19.43\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(105.8 133.78) rotate(-255.56734849193924)\" d=\"M0 0C3.53 5.52 3.53 15.46 0 22.08C-3.53 15.46 -3.53 5.52 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(105.8 133.78) rotate(-255.56734849193924)\" d=\"M0 2.21V19.43\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(102.96 123.2) rotate(-134.56436741271847)\" d=\"M0 0C3.38 5.28 3.38 14.78 0 21.12C-3.38 14.78 -3.38 5.28 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(102.96 123.2) rotate(-134.56436741271847)\" d=\"M0 2.11V18.59\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(102.96 123.2) rotate(-258.56436741271847)\" d=\"M0 0C3.38 5.28 3.38 14.78 0 21.12C-3.38 14.78 -3.38 5.28 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(102.96 123.2) rotate(-258.56436741271847)\" d=\"M0 2.11V18.59\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(99.62 112.98) rotate(-137.67309393832892)\" d=\"M0 0C3.23 5.04 3.23 14.11 0 20.16C-3.23 14.11 -3.23 5.04 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(99.62 112.98) rotate(-137.67309393832892)\" d=\"M0 2.02V17.74\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(99.62 112.98) rotate(-261.6730939383289)\" d=\"M0 0C3.23 5.04 3.23 14.11 0 20.16C-3.23 14.11 -3.23 5.04 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(99.62 112.98) rotate(-261.6730939383289)\" d=\"M0 2.02V17.74\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(95.78 103.11) rotate(-140.88063717641768)\" d=\"M0 0C3.07 4.8 3.07 13.44 0 19.2C-3.07 13.44 -3.07 4.8 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(95.78 103.11) rotate(-140.88063717641768)\" d=\"M0 1.92V16.9\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(95.78 103.11) rotate(-264.8806371764177)\" d=\"M0 0C3.07 4.8 3.07 13.44 0 19.2C-3.07 13.44 -3.07 4.8 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(95.78 103.11) rotate(-264.8806371764177)\" d=\"M0 1.92V16.9\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(91.44 93.6) rotate(-144.1708203835544)\" d=\"M0 0C2.92 4.56 2.92 12.77 0 18.24C-2.92 12.77 -2.92 4.56 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(91.44 93.6) rotate(-144.1708203835544)\" d=\"M0 1.82V16.05\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(91.44 93.6) rotate(-268.1708203835544)\" d=\"M0 0C2.92 4.56 2.92 12.77 0 18.24C-2.92 12.77 -2.92 4.56 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(91.44 93.6) rotate(-268.1708203835544)\" d=\"M0 1.82V16.05\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(86.6 84.44) rotate(-147.52446690419112)\" d=\"M0 0C2.76 4.32 2.76 12.1 0 17.28C-2.76 12.1 -2.76 4.32 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(86.6 84.44) rotate(-147.52446690419112)\" d=\"M0 1.73V15.21\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(86.6 84.44) rotate(-271.5244669041911)\" d=\"M0 0C2.76 4.32 2.76 12.1 0 17.28C-2.76 12.1 -2.76 4.32 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(86.6 84.44) rotate(-271.5244669041911)\" d=\"M0 1.73V15.21\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(81.27 75.64) rotate(-150.91993540394967)\" d=\"M0 0C2.61 4.08 2.61 11.42 0 16.32C-2.61 11.42 -2.61 4.08 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(81.27 75.64) rotate(-150.91993540394967)\" d=\"M0 1.63V14.36\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(81.27 75.64) rotate(-274.9199354039497)\" d=\"M0 0C2.61 4.08 2.61 11.42 0 16.32C-2.61 11.42 -2.61 4.08 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(81.27 75.64) rotate(-274.9199354039497)\" d=\"M0 1.63V14.36\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(75.44 67.2) rotate(-154.33388208256648)\" d=\"M0 0C2.46 3.84 2.46 10.75 0 15.36C-2.46 10.75 -2.46 3.84 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(75.44 67.2) rotate(-154.33388208256648)\" d=\"M0 1.54V13.52\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(75.44 67.2) rotate(-278.33388208256645)\" d=\"M0 0C2.46 3.84 2.46 10.75 0 15.36C-2.46 10.75 -2.46 3.84 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(75.44 67.2) rotate(-278.33388208256645)\" d=\"M0 1.54V13.52\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(69.11 59.11) rotate(-157.7421908310453)\" d=\"M0 0C2.3 3.6 2.3 10.08 0 14.4C-2.3 10.08 -2.3 3.6 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(69.11 59.11) rotate(-157.7421908310453)\" d=\"M0 1.44V12.67\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(69.11 59.11) rotate(-281.74219083104526)\" d=\"M0 0C2.3 3.6 2.3 10.08 0 14.4C-2.3 10.08 -2.3 3.6 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(69.11 59.11) rotate(-281.74219083104526)\" d=\"M0 1.44V12.67\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(62.28 51.38) rotate(-161.12098249701086)\" d=\"M0 0C2.15 3.36 2.15 9.41 0 13.44C-2.15 9.41 -2.15 3.36 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(62.28 51.38) rotate(-161.12098249701086)\" d=\"M0 1.34V11.83\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(62.28 51.38) rotate(-285.12098249701086)\" d=\"M0 0C2.15 3.36 2.15 9.41 0 13.44C-2.15 9.41 -2.15 3.36 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(62.28 51.38) rotate(-285.12098249701086)\" d=\"M0 1.34V11.83\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(54.96 44) rotate(-164.44759968685648)\" d=\"M0 0C2 3.12 2 8.74 0 12.48C-2 8.74 -2 3.12 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(54.96 44) rotate(-164.44759968685648)\" d=\"M0 1.25V10.98\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(54.96 44) rotate(-288.4475996868565)\" d=\"M0 0C2 3.12 2 8.74 0 12.48C-2 8.74 -2 3.12 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(54.96 44) rotate(-288.4475996868565)\" d=\"M0 1.25V10.98\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(47.14 36.98) rotate(-167.70146813570338)\" d=\"M0 0C1.84 2.88 1.84 8.06 0 11.52C-1.84 8.06 -1.84 2.88 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(47.14 36.98) rotate(-167.70146813570338)\" d=\"M0 1.15V10.14\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(47.14 36.98) rotate(-291.7014681357034)\" d=\"M0 0C1.84 2.88 1.84 8.06 0 11.52C-1.84 8.06 -1.84 2.88 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(47.14 36.98) rotate(-291.7014681357034)\" d=\"M0 1.15V10.14\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(38.82 30.31) rotate(-170.86475826597308)\" d=\"M0 0C1.69 2.64 1.69 7.39 0 10.56C-1.69 7.39 -1.69 2.64 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(38.82 30.31) rotate(-170.86475826597308)\" d=\"M0 1.06V9.29\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(38.82 30.31) rotate(-294.8647582659731)\" d=\"M0 0C1.69 2.64 1.69 7.39 0 10.56C-1.69 7.39 -1.69 2.64 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(38.82 30.31) rotate(-294.8647582659731)\" d=\"M0 1.06V9.29\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/>",farmers:"<circle cx=\"112\" cy=\"38\" r=\"20\" fill=\"#FFC93C\"/><path d=\"M137 38L144 38\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M133.65 50.5L139.71 54\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M124.5 59.65L128 65.71\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M112 63L112 70\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M99.5 59.65L96 65.71\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M90.35 50.5L84.29 54\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M87 38L80 38\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M90.35 25.5L84.29 22\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M99.5 16.35L96 10.29\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M112 13L112 6\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M124.5 16.35L128 10.29\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M133.65 25.5L139.71 22\" stroke=\"#FFC93C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M0 128C40 118 110 116 150 124V160H0Z\" fill=\"#7CB342\"/><path d=\"M0 140C50 130 100 130 150 138V160H0Z\" fill=\"#558B2F\"/><path d=\"M14 160C30 146 44 140 60 136M50 160C62 148 76 142 92 139M92 160C104 150 116 146 132 143\" stroke=\"#9CCC65\" stroke-width=\"1.6\" fill=\"none\" opacity=\".7\"/><path d=\"M58 150C58 120 60 90 64 50\" stroke=\"#558B2F\" stroke-width=\"3.4\" stroke-linecap=\"round\" fill=\"none\"/><path transform=\"translate(60 124) rotate(-72)\" d=\"M0 0C5.6 7.5 5.6 21 0 30C-5.6 21 -5.6 7.5 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(60 124) rotate(-72)\" d=\"M0 3V26.4\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(61 104) rotate(-66)\" d=\"M0 0C5 7 5 19.6 0 28C-5 19.6 -5 7 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(61 104) rotate(-66)\" d=\"M0 2.8V24.64\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(63 70) rotate(60)\" d=\"M0 0C4.2 5.5 4.2 15.4 0 22C-4.2 15.4 -4.2 5.5 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(63 70) rotate(60)\" d=\"M0 2.2V19.36\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><g transform=\"translate(76 78) rotate(24) scale(2.5)\"><path d=\"M0 4C5 7 5.4 17 0 23C-5.4 17-5 7 0 4Z\" fill=\"url(#fxCorn)\"/><ellipse cx=\"-2.1\" cy=\"8\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"8\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"8\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"-2.1\" cy=\"11\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"11\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"11\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"-2.1\" cy=\"14\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"14\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"14\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"-2.1\" cy=\"17\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"17\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"17\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"-2.1\" cy=\"20\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"0\" cy=\"20\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><ellipse cx=\"2.1\" cy=\"20\" rx=\".95\" ry=\".8\" fill=\"#FFF3B8\" opacity=\".6\"/><path transform=\"translate(-1.4 5) rotate(-6)\" d=\"M0 0C2.6 3 2.6 8.4 0 12C-2.6 8.4 -2.6 3 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(-1.4 5) rotate(-6)\" d=\"M0 1.2V10.56\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/><path transform=\"translate(1 5) rotate(10)\" d=\"M0 0C2.6 3 2.6 8.4 0 12C-2.6 8.4 -2.6 3 0 0Z\" fill=\"url(#fxLeaf)\"/><path transform=\"translate(1 5) rotate(10)\" d=\"M0 1.2V10.56\" stroke=\"#E6F5DF\" stroke-width=\".5\" opacity=\".6\"/></g><path d=\"M64 50C60 40 56 34 50 30M64 50C66 40 70 34 76 30M64 50V36\" stroke=\"#C9A24B\" stroke-width=\"1.4\" stroke-linecap=\"round\" fill=\"none\"/>",tree:"<ellipse cx=\"75\" cy=\"152\" rx=\"72\" ry=\"7.5\" fill=\"#fff\" opacity=\".92\"/><rect x=\"70\" y=\"124\" width=\"10\" height=\"18\" rx=\"1.5\" fill=\"#6B4226\"/><path d=\"M75 20L97 54Q89.67 59 82.33 54Q75 59 67.67 54Q60.33 59 53 54Z\" fill=\"url(#fxTree)\"/><path d=\"M75 24L56.08 53\" stroke=\"#4FA06E\" stroke-width=\"1\" opacity=\".5\" fill=\"none\"/><path d=\"M75 38L109 80Q100.5 85 92 80Q83.5 85 75 80Q66.5 85 58 80Q49.5 85 41 80Z\" fill=\"url(#fxTree)\"/><path d=\"M75 42L45.76 79\" stroke=\"#4FA06E\" stroke-width=\"1\" opacity=\".5\" fill=\"none\"/><path d=\"M75 58L121 106Q111.8 111 102.6 106Q93.4 111 84.2 106Q75 111 65.8 106Q56.6 111 47.4 106Q38.2 111 29 106Z\" fill=\"url(#fxTree)\"/><path d=\"M75 62L35.44 105\" stroke=\"#4FA06E\" stroke-width=\"1\" opacity=\".5\" fill=\"none\"/><path d=\"M75 82L133 130Q123.33 135 113.67 130Q104 135 94.33 130Q84.67 135 75 130Q65.33 135 55.67 130Q46 135 36.33 130Q26.67 135 17 130Z\" fill=\"url(#fxTree)\"/><path d=\"M75 86L25.12 129\" stroke=\"#4FA06E\" stroke-width=\"1\" opacity=\".5\" fill=\"none\"/><path d=\"M58 44Q75 59 92 50\" stroke=\"#F3D27A\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-dasharray=\".1 2.6\" fill=\"none\"/><path d=\"M50 68Q75 85 100 76\" stroke=\"#F3D27A\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-dasharray=\".1 2.6\" fill=\"none\"/><path d=\"M40 94Q75 111 110 102\" stroke=\"#F3D27A\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-dasharray=\".1 2.6\" fill=\"none\"/><path d=\"M32 118Q75 133 118 124\" stroke=\"#F3D27A\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-dasharray=\".1 2.6\" fill=\"none\"/><circle cx=\"66\" cy=\"40\" r=\"3.6\" fill=\"url(#fxRed)\"/><circle cx=\"64.74\" cy=\"38.56\" r=\"1.01\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"84\" cy=\"46\" r=\"3.2\" fill=\"url(#fxSilver)\"/><circle cx=\"82.88\" cy=\"44.72\" r=\"0.9\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"60\" cy=\"60\" r=\"4\" fill=\"url(#fxSilver)\"/><circle cx=\"58.6\" cy=\"58.4\" r=\"1.12\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"90\" cy=\"64\" r=\"4.4\" fill=\"url(#fxRed)\"/><circle cx=\"88.46\" cy=\"62.24\" r=\"1.23\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"75\" cy=\"70\" r=\"3.2\" fill=\"url(#fxRed)\"/><circle cx=\"73.88\" cy=\"68.72\" r=\"0.9\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"52\" cy=\"86\" r=\"4.6\" fill=\"url(#fxRed)\"/><circle cx=\"50.39\" cy=\"84.16\" r=\"1.29\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"98\" cy=\"84\" r=\"4\" fill=\"url(#fxSilver)\"/><circle cx=\"96.6\" cy=\"82.4\" r=\"1.12\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"70\" cy=\"90\" r=\"3.6\" fill=\"url(#fxSilver)\"/><circle cx=\"68.74\" cy=\"88.56\" r=\"1.01\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"86\" cy=\"96\" r=\"4.8\" fill=\"url(#fxRed)\"/><circle cx=\"84.32\" cy=\"94.08\" r=\"1.34\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"44\" cy=\"106\" r=\"4.8\" fill=\"url(#fxSilver)\"/><circle cx=\"42.32\" cy=\"104.08\" r=\"1.34\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"106\" cy=\"104\" r=\"5\" fill=\"url(#fxRed)\"/><circle cx=\"104.25\" cy=\"102\" r=\"1.4\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"62\" cy=\"108\" r=\"4\" fill=\"url(#fxRed)\"/><circle cx=\"60.6\" cy=\"106.4\" r=\"1.12\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"118\" cy=\"124\" r=\"4.4\" fill=\"url(#fxSilver)\"/><circle cx=\"116.46\" cy=\"122.24\" r=\"1.23\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"30\" cy=\"124\" r=\"4.2\" fill=\"url(#fxRed)\"/><circle cx=\"28.53\" cy=\"122.32\" r=\"1.18\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"94\" cy=\"116\" r=\"3.6\" fill=\"url(#fxSilver)\"/><circle cx=\"92.74\" cy=\"114.56\" r=\"1.01\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"78\" cy=\"52\" r=\"2.8\" fill=\"url(#fxRed)\"/><circle cx=\"77.02\" cy=\"50.88\" r=\"0.78\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"56\" cy=\"98\" r=\"3\" fill=\"url(#fxRed)\"/><circle cx=\"54.95\" cy=\"96.8\" r=\"0.84\" fill=\"#fff\" opacity=\".6\"/><circle cx=\"100\" cy=\"72\" r=\"2.8\" fill=\"url(#fxSilver)\"/><circle cx=\"99.02\" cy=\"70.88\" r=\"0.78\" fill=\"#fff\" opacity=\".6\"/><path d=\"M75 5L77.47 11.6L84.51 11.91L78.99 16.3L80.88 23.09L75 19.2L69.12 23.09L71.01 16.3L65.49 11.91L72.53 11.6Z\" fill=\"url(#fxBowRed)\" stroke=\"#F3D27A\" stroke-width=\"1\" stroke-linejoin=\"round\"/><clipPath id=\"fxStr\"><rect x=\"96\" y=\"128\" width=\"44\" height=\"24\" rx=\"2\"/></clipPath>\n<rect x=\"12\" y=\"128\" width=\"42\" height=\"24\" rx=\"2\" fill=\"#C9D6E6\"/><path d=\"M12 134h42\" stroke=\"#fff\" stroke-width=\".6\" opacity=\".6\"/>\n<g fill=\"#fff\" opacity=\".55\"><path d=\"M20 140l1 1.8 2 .2-1.5 1.3.5 2-2-1.1-2 1.1.5-2-1.5-1.3 2-.2z\" transform=\"scale(.8) translate(5.0 35.0)\"/><path d=\"M34 148l1 1.8 2 .2-1.5 1.3.5 2-2-1.1-2 1.1.5-2-1.5-1.3 2-.2z\" transform=\"scale(.8) translate(8.5 37.0)\"/><path d=\"M44 138l1 1.8 2 .2-1.5 1.3.5 2-2-1.1-2 1.1.5-2-1.5-1.3 2-.2z\" transform=\"scale(.8) translate(11.0 34.5)\"/></g>\n<rect x=\"29\" y=\"128\" width=\"6\" height=\"24\" fill=\"#C8182C\"/><rect x=\"12\" y=\"137\" width=\"42\" height=\"5\" fill=\"#C8182C\"/>\n<path d=\"M32 128C27 121 21 123 24 127.6ZM32 128C37 121 43 123 40 127.6Z\" fill=\"#E02A3C\"/>\n<rect x=\"96\" y=\"128\" width=\"44\" height=\"24\" rx=\"2\" fill=\"#EEF1F5\"/><g clip-path=\"url(#fxStr)\" stroke=\"#AEB8C6\" stroke-width=\"2.4\"><path d=\"M78 152L92 128\"/><path d=\"M84 152L98 128\"/><path d=\"M90 152L104 128\"/><path d=\"M96 152L110 128\"/><path d=\"M102 152L116 128\"/><path d=\"M108 152L122 128\"/><path d=\"M114 152L128 128\"/><path d=\"M120 152L134 128\"/><path d=\"M126 152L140 128\"/><path d=\"M132 152L146 128\"/><path d=\"M138 152L152 128\"/><path d=\"M144 152L158 128\"/></g>\n<rect x=\"115\" y=\"128\" width=\"6\" height=\"24\" fill=\"#C8182C\"/><rect x=\"96\" y=\"137\" width=\"44\" height=\"5\" fill=\"#C8182C\"/>\n<path d=\"M118 128C113 121 107 123 110 127.6ZM118 128C123 121 129 123 126 127.6Z\" fill=\"#E02A3C\"/>\n<rect x=\"50\" y=\"114\" width=\"50\" height=\"40\" rx=\"2.5\" fill=\"url(#fxBowRed)\"/>\n<g fill=\"#fff\" opacity=\".7\"><circle cx=\"54\" cy=\"118\" r=\".9\"/><circle cx=\"54\" cy=\"123\" r=\".9\"/><circle cx=\"54\" cy=\"128\" r=\".9\"/><circle cx=\"54\" cy=\"138\" r=\".9\"/><circle cx=\"54\" cy=\"143\" r=\".9\"/><circle cx=\"54\" cy=\"148\" r=\".9\"/><circle cx=\"59\" cy=\"118\" r=\".9\"/><circle cx=\"59\" cy=\"123\" r=\".9\"/><circle cx=\"59\" cy=\"128\" r=\".9\"/><circle cx=\"59\" cy=\"138\" r=\".9\"/><circle cx=\"59\" cy=\"143\" r=\".9\"/><circle cx=\"59\" cy=\"148\" r=\".9\"/><circle cx=\"64\" cy=\"118\" r=\".9\"/><circle cx=\"64\" cy=\"123\" r=\".9\"/><circle cx=\"64\" cy=\"128\" r=\".9\"/><circle cx=\"64\" cy=\"138\" r=\".9\"/><circle cx=\"64\" cy=\"143\" r=\".9\"/><circle cx=\"64\" cy=\"148\" r=\".9\"/><circle cx=\"69\" cy=\"118\" r=\".9\"/><circle cx=\"69\" cy=\"123\" r=\".9\"/><circle cx=\"69\" cy=\"128\" r=\".9\"/><circle cx=\"69\" cy=\"138\" r=\".9\"/><circle cx=\"69\" cy=\"143\" r=\".9\"/><circle cx=\"69\" cy=\"148\" r=\".9\"/><circle cx=\"84\" cy=\"118\" r=\".9\"/><circle cx=\"84\" cy=\"123\" r=\".9\"/><circle cx=\"84\" cy=\"128\" r=\".9\"/><circle cx=\"84\" cy=\"138\" r=\".9\"/><circle cx=\"84\" cy=\"143\" r=\".9\"/><circle cx=\"84\" cy=\"148\" r=\".9\"/><circle cx=\"89\" cy=\"118\" r=\".9\"/><circle cx=\"89\" cy=\"123\" r=\".9\"/><circle cx=\"89\" cy=\"128\" r=\".9\"/><circle cx=\"89\" cy=\"138\" r=\".9\"/><circle cx=\"89\" cy=\"143\" r=\".9\"/><circle cx=\"89\" cy=\"148\" r=\".9\"/><circle cx=\"94\" cy=\"118\" r=\".9\"/><circle cx=\"94\" cy=\"123\" r=\".9\"/><circle cx=\"94\" cy=\"128\" r=\".9\"/><circle cx=\"94\" cy=\"138\" r=\".9\"/><circle cx=\"94\" cy=\"143\" r=\".9\"/><circle cx=\"94\" cy=\"148\" r=\".9\"/></g>\n<rect x=\"71\" y=\"114\" width=\"8\" height=\"40\" fill=\"#E4E9F0\"/><rect x=\"50\" y=\"129\" width=\"50\" height=\"7\" fill=\"#E4E9F0\"/><path d=\"M71 114v40M79 114v40M50 129h50M50 136h50\" stroke=\"#9AA6B6\" stroke-width=\".5\"/>\n<path d=\"M75 114C68 104 58 106 63 113.4ZM75 114C82 104 92 106 87 113.4Z\" fill=\"#E4E9F0\" stroke=\"#9AA6B6\" stroke-width=\".5\"/><circle cx=\"75\" cy=\"113.6\" r=\"3.2\" fill=\"url(#fxRed)\"/>"}};
// Christmas: a red satin ribbon draped in shallow swags, tied with bows, with gold bells and red baubles under the bows
// and small silver baubles in the dips. It has its own row at the top of Home.
function festSwag(S){const W=Math.max(320,Math.min(1400,innerWidth||390)),n=Math.max(3,Math.round(W/130)),SW=W/n,A=11,SAG=13,sw=S.sw;
  let d=`M-8 ${A}`;for(let k=0;k<n;k++)d+=`Q${(k*SW+SW/2).toFixed(1)} ${A+2*SAG} ${((k+1)*SW+(k===n-1?8:0)).toFixed(1)} ${A}`;
  const hang=(x,y,art,sc,i)=>`<g transform="translate(${x.toFixed(1)} ${y})"><g class="fsw" style="animation-delay:-${(i*1.7%5).toFixed(1)}s"><g transform="scale(${sc})">${art}</g></g></g>`;
  let g='';for(let k=0;k<n;k++){const [a,sc]=sw.dip[k%sw.dip.length];g+=hang(k*SW+SW/2,A+SAG-.4,FXART[a],sc,k+3)}
  for(let k=1;k<n;k++){const [a,sc]=sw.hang[(k-1)%sw.hang.length];g+=hang(k*SW,A+2,FXART[a],sc,k)+(sw.knot?`<g transform="translate(${(k*SW).toFixed(1)} ${A+.5}) scale(${sw.knot[1]})">${FXART[sw.knot[0]]}</g>`:'')}
  const rib=FRIB[sw.rib].map(([c,w,dy,x])=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${dy?` transform="translate(0 ${dy})"`:''} ${x||''}/>`).join('');
  return `<div class="fstrip swag" aria-hidden="true"><svg viewBox="0 0 ${W} 62" preserveAspectRatio="xMidYMin slice">${rib}${g}</svg></div>`}
// The greeting card at the end of Home: the day's picture and greeting. Part of the page, like any card.
function festCard(){const f=FEST,S=f&&FSTYLE[f.k],C=S&&S.card;if(!C)return '';const dark=C.ink==='#fff';
  const dots=[[18,22,1.2],[46,70,.9],[120,18,1.4],[160,52,1],[210,26,1.1],[96,96,1],[30,118,1.3],[180,104,.9],[250,64,1.2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  return `<div class="fcard in${dark?'':' lt'}" style="background:linear-gradient(155deg,${C.bg[0]} 0%,${C.bg[1]} 55%,${C.bg[2]} 100%);color:${C.ink}">${dark?`<svg class="fcsnow" viewBox="0 0 300 150" preserveAspectRatio="xMinYMin slice" aria-hidden="true">${dots}</svg>`:''}<div class="fct"><b>${esc(f.hi)}</b><span>${esc(C.sub)}</span></div><svg class="fctree" viewBox="0 0 150 160" aria-hidden="true">${FXART.cards[C.art]}</svg></div>`}
// The string: shallow scallops across the full width, with a charm every third of a scallop (pennants: every quarter).
function festStrip(){const f=FEST,S=f&&FSTYLE[f.k];if(!S)return '';
  const dk=document.getElementById('screen')?.classList.contains('dk');if(S.ch==='swag')return festSwag(S);
  const W=Math.max(320,Math.min(1400,innerWidth||390)),n=Math.max(3,Math.round(W/84)),SW=W/n;
  const per=S.ch==='pennant'?4:3,wire=S.wire[dk?1:0],cap=S.ch==='lantern'?'#B48A2C':dk?'#C9D1DC':'#7D8796',CH=FCHARM[S.ch];
  let d='M0 3',g='',i=0;const defs=S.cols.filter((c,j,a)=>a.indexOf(c)===j).map((c,j)=>`<radialGradient id="fg${j}"><stop offset="0" stop-color="${c}" stop-opacity=".9"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
  const gid=c=>'fg'+S.cols.filter((c2,j,a)=>a.indexOf(c2)===j).indexOf(c);
  for(let k=0;k<n;k++){const x0=k*SW;d+=`Q${(x0+SW/2).toFixed(1)} 21 ${(x0+SW).toFixed(1)} 3`;
    for(let j=0;j<per;j++,i++){const t=(j+.5)/per,x=x0+SW*t,y=3+36*t*(1-t),c=S.cols[i%S.cols.length],dl=((i*.37)%2.6).toFixed(2);
      const ang=S.ch==='pennant'?Math.atan(36*(1-2*t)/SW)*180/Math.PI:0;
      g+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})${ang?` rotate(${ang.toFixed(1)})`:''}">`+CH.map(([r,p])=>
        r==='glow'?`<circle class="fglo" style="animation-delay:-${dl}s" cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="url(#${gid(c)})"/>`
        :r==='line'||r==='vein'?`<path d="${p}" stroke="${r==='line'?wire:'rgba(255,255,255,.55)'}" stroke-width="${r==='line'?.9:.7}" fill="none"/>`
        :r==='flag'?(c==='#FCD116'?`<path d="${p}" fill="#111"/>`:'')
        :`<path d="${p}" fill="${r==='main'?c:r==='cap'?cap:r==='core'?'#E8B23A':'#fff'}"${r==='hi'?' opacity=".6"':''}${r==='main'&&CH.some(q=>q[0]==='glow')?` class="fmn" style="animation-delay:-${dl}s"`:''}/>`).join('')+'</g>'}}
  return `<div class="fstrip" aria-hidden="true"><svg viewBox="0 0 ${W} 32" preserveAspectRatio="xMidYMin slice"><defs>${defs}</defs><path d="${d}" fill="none" stroke="${wire}" stroke-width="1.1" stroke-linecap="round"/>${g}</svg></div>`}
// The line drawing in the corner of the Up next card.
// Everyday line drawings for the corner of the Home card and the Learn cards (the holiday mark takes their place on
// festive days). Geometric like the snowflake, so they look intentional where the corner cuts them. Home: the course's
// drawing when a session is next, sparkles when the day is done, a compass rose while setting up. Learn: the course's.
const DMARK={
  atom:'M59 32A27 9.5 0 1 0 5 32A27 9.5 0 1 0 59 32M45.5 55.38A27 9.5 60 1 0 18.5 8.62A27 9.5 60 1 0 45.5 55.38M18.5 55.38A27 9.5 120 1 0 45.5 8.62A27 9.5 120 1 0 18.5 55.38M27.8 32a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M30.6 32a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0M4.73 28.75a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0M45.9 49.87a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0M17.75 35.53a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0',
  sparkles:'M28 10C30.64 29.36 30.64 29.36 50 32C30.64 34.64 30.64 34.64 28 54C25.36 34.64 25.36 34.64 6 32C25.36 29.36 25.36 29.36 28 10ZM51 4.5C52.02 11.98 52.02 11.98 59.5 13C52.02 14.02 52.02 14.02 51 21.5C49.98 14.02 49.98 14.02 42.5 13C49.98 11.98 49.98 11.98 51 4.5ZM52 42.5C52.66 47.34 52.66 47.34 57.5 48C52.66 48.66 52.66 48.66 52 53.5C51.34 48.66 51.34 48.66 46.5 48C51.34 47.34 51.34 47.34 52 42.5ZM10.7 13a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M45 28a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M12.8 54a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0M59 32a1 1 0 1 0 2 0a1 1 0 1 0 -2 0',
  rose:'M5 32a27 27 0 1 0 54 0a27 27 0 1 0 -54 0M9.5 32a22.5 22.5 0 1 0 45 0a22.5 22.5 0 1 0 -45 0M32 9.5L32 5M40.61 11.21L41.57 8.9M47.91 16.09L51.09 12.91M52.79 23.39L55.1 22.43M54.5 32L59 32M52.79 40.61L55.1 41.57M47.91 47.91L51.09 51.09M40.61 52.79L41.57 55.1M32 54.5L32 59M23.39 52.79L22.43 55.1M16.09 47.91L12.91 51.09M11.21 40.61L8.9 41.57M9.5 32L5 32M11.21 23.39L8.9 22.43M16.09 16.09L12.91 12.91M23.39 11.21L22.43 8.9M32 12L33.76 27.75L40.49 23.51L36.25 30.24L52 32L36.25 33.76L40.49 40.49L33.76 36.25L32 52L30.24 36.25L23.51 40.49L27.75 33.76L12 32L27.75 30.24L23.51 23.51L30.24 27.75ZM32 32L32 12M32 32L40.49 23.51M32 32L52 32M32 32L40.49 40.49M32 32L32 52M32 32L23.51 40.49M32 32L12 32M32 32L23.51 23.51M29.8 32a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0',
  code:'M23 12C17 12 16 15 16 20V27C16 30 14 32 10 32C14 32 16 34 16 37V44C16 49 17 52 23 52M41 12C47 12 48 15 48 20V27C48 30 50 32 54 32C50 32 48 34 48 37V44C48 49 47 52 41 52M36 19L28 45M56.7 8a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0M5.7 57a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0',
  chip:'M22 17H42A5 5 0 0 1 47 22V42A5 5 0 0 1 42 47H22A5 5 0 0 1 17 42V22A5 5 0 0 1 22 17ZM26 26H38V38H26ZM29.8 32a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0M23 17V11M23 47V53M17 23H11M47 23H53M29 17V11M29 47V53M17 29H11M47 29H53M35 17V11M35 47V53M17 35H11M47 35H53M41 17V11M41 47V53M17 41H11M47 41H53M29 11V7L25 3M22.5 2.2a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0M53 35H57L61 39M60.5 40a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0M11 29H7L4 26',
  geo:'M8 33a24 24 0 1 0 48 0a24 24 0 1 0 -48 0M32 9L52.78 45L11.22 45ZM20 33a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M32 9V45M30.2 9a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M50.98 45a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M9.42 45a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M27 45V40H32',
  dna:'M46.08 5.51L47.22 7.53L48.29 9.52L49.23 11.43L49.98 13.25L50.49 14.93L50.72 16.47L50.64 17.84L50.22 19.04L49.46 20.05L48.37 20.89L46.97 21.56L45.29 22.08L43.36 22.47L41.25 22.76L39 22.98L36.69 23.17L34.39 23.36L32.14 23.58L30.03 23.87L28.1 24.27L26.42 24.79L25.02 25.46L23.93 26.29L23.17 27.31L22.75 28.5L22.67 29.87L22.9 31.41L23.41 33.1L24.16 34.91L25.1 36.83L26.17 38.81L27.31 40.83L28.44 42.85L29.51 44.83L30.45 46.75L31.2 48.56L31.71 50.25L31.94 51.79L31.86 53.16L31.44 54.35L30.68 55.37L29.59 56.2L28.19 56.87L26.51 57.39L24.58 57.79L22.47 58.08L20.23 58.3L17.92 58.49M46.08 5.51L43.77 5.7L41.53 5.92L39.42 6.21L37.49 6.61L35.81 7.13L34.41 7.8L33.32 8.63L32.56 9.65L32.14 10.84L32.06 12.21L32.29 13.75L32.8 15.44L33.55 17.25L34.49 19.17L35.56 21.15L36.69 23.17L37.83 25.19L38.9 27.17L39.84 29.09L40.59 30.9L41.1 32.59L41.33 34.13L41.25 35.5L40.83 36.69L40.07 37.71L38.98 38.54L37.58 39.21L35.9 39.73L33.97 40.13L31.86 40.42L29.61 40.64L27.31 40.83L25 41.02L22.75 41.24L20.64 41.53L18.71 41.92L17.03 42.44L15.63 43.11L14.54 43.95L13.78 44.96L13.36 46.16L13.28 47.53L13.51 49.07L14.02 50.75L14.77 52.57L15.71 54.48L16.78 56.47L17.92 58.49M47.68 9.19L42.14 6.25M49.17 14.23L37.13 7.83M48.63 18.19L34.15 10.49M45.65 20.85L33.61 14.45M40.64 22.44L35.1 19.49M29.23 24.86L39.47 30.31M25.49 27.12L39.69 34.67M24.14 30.65L37.52 37.76M25.04 35.38L33.09 39.66M29.57 46.28L21.52 42M30.47 51.01L17.1 43.89M29.12 54.54L14.92 46.99M25.38 56.8L15.14 51.35',
  chart:'M8 6V56H60M14 44H20V56M24 36H30V56M34 40H40V56M44 28H50V56M12 34L23 26L33 30L44 17L56 9M50 8H57V15M21.4 26a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M31.4 30a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0M42.4 17a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0',
  globe:'M8 32a24 24 0 1 0 48 0a24 24 0 1 0 -48 0M32 8A12 24 0 1 0 32 56A12 24 0 1 0 32 8M32 8V56M8 32H56M11 20H53M11 44H53M60.74 20.39A31 8.5 -22 1 0 3.26 43.61M2.96 48.11a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0',
  quill:'M54 6C36 8 22 20 18 40L15 50M54 6C50 22 40 34 22 42M54 6C40 14 28 26 22 42M40 13L34 21M46 16L38 26M48 22L36 32M34 18L29 28M28 26L25 35M15 50L11 58M8 60C14 56 20 61 27 57C31 55 35 56 38 58'};
// Which drawing suits a course, from its name. Architecture and electronics before programming ("Computer Architecture").
function subjMark(n,d){n=(n||'').toLowerCase();for(const[k,re]of[
 ['chip',/architect|electr|circuit|digital log|hardware|microprocess|embedded|engineering|robot/],
 ['code',/program|software|algorithm|data struct|coding|web|java|python|comput|information tech|\bict\b|\bit\b|database|network|cyber|artificial|machine learn/],
 ['geo',/math|calculus|algebra|statistic|discrete|geometr|trigonom|probabil|numerical|linear|quantitative/],
 ['atom',/physic|chemi|science|mechanic|thermo|quantum|material/],
 ['dna',/bio|anatom|physiolog|health|nurs|medic|pharm|genetic|agric|zoolog|botan|microb|nutrition|food/],
 ['chart',/econom|business|account|financ|market|manage|commerce|entrepreneur|bank|procure|supply/],
 ['globe',/geograph|social|government|politic|international|tourism|environment|civic|development/],
 ['quill',/english|literat|language|french|twi|ewe|\bga\b|history|law|religio|christian|islam|philosoph|communicat|writing|music|\bart|theatre|journalism/]])
 if(re.test(n))return k;return d||'sparkles'}
function dayMark(k){return DMARK[k]?`<svg class="fmark day dm-${k}" viewBox="0 0 64 64" aria-hidden="true"><path d="${DMARK[k]}"/></svg>`:''}
function festMark(soft){const f=FEST,S=f&&FSTYLE[f.k];return S?`<svg class="fmark${soft?' soft':''}" viewBox="0 0 64 64" aria-hidden="true"><path d="${FMARK[S.mark]}"/></svg>`:''}

/* =====================================================================
   RENDER + DOCK
   ===================================================================== */
const TABS=[['home','Home','home'],['plan','Plan','plan'],['donxy','Donxy','spark'],['learn','Learn','video'],['me','Me','me']];
function renderDock(){const inApp=st.stage==='app';dock.classList.toggle('away',!inApp||!!st.play);document.documentElement.classList.toggle('noai',!aiOK());if(!aiOK()&&st.tab==='donxy')st.tab='home';
 if(!dock.firstChild)dock.innerHTML='<div class="dkglass" aria-hidden="true"></div><svg class="dkbg" aria-hidden="true"><defs><linearGradient id="dkf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="f0"/><stop offset="1" class="f1"/></linearGradient><linearGradient id="dkr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="r0"/><stop offset="1" class="r1"/></linearGradient><filter id="dks" x="-12%" y="-45%" width="124%" height="230%"><feGaussianBlur in="SourceAlpha" stdDeviation="11"/><feOffset dy="10" result="o"/><feFlood class="dsc"/><feComposite in2="o" operator="in"/><feComposite in2="SourceAlpha" operator="out"/></filter></defs><path class="dsh" filter="url(#dks)"/><path class="dfill"/><path class="drim"/></svg><span class="dind" id="dind"></span>'+TABS.map(([k,l,i])=>k==='donxy'&&!aiOK()?`<button class="fabw qzfab slvfab" data-tab="solve" aria-label="Solve: step-by-step answers, works offline"><span class="fab"><svg class="ring" viewBox="0 0 66 66" aria-hidden="true"><defs><linearGradient id="qzg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${CLC('#5B4BFF')}"/><stop offset="1" stop-color="${CLC('#FF4FA0')}"/></linearGradient></defs><circle cx="33" cy="33" r="31" stroke="url(#qzg)" stroke-width="3" fill="none" opacity=".35"/></svg><span class="forb qzo"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 13.2l2.6-1.1 3.1 6.9L13.6 5h7"/><path d="M14.8 10.4l4.4 5.4M19.2 10.4l-4.4 5.4"/></svg></span></span><span class="lbl2">Solve</span></button>`:k==='donxy'?`<button class="fabw" data-tab="donxy" aria-label="Ask Donxy, your AI tutor"><span class="fab dxonly"><span class="forb dx">${DONXY()}</span></span><span class="lbl2">Donxy</span></button>`:`<button data-tab="${k}">${ic(i,24)}<span class="lbl">${l}</span></button>`).join('');
 dock.querySelectorAll('[data-tab]:not(.fabw)').forEach(b=>b.classList.toggle('on',b.dataset.tab===st.tab));dxDock();
 dockShape();
 const on=dock.querySelector('button.on'),ind=$('#dind');if(on){ind.style.opacity=1;requestAnimationFrame(()=>ind.style.transform=`translateX(${on.offsetLeft+(on.offsetWidth-48)/2}px)`)}else ind.style.opacity=0}
// The bar's outline: rounded ends and a smooth dip around the round centre button.
function dockShape(){const p=dock.querySelector('.dkbg .dfill');if(!p)return;const W=dock.clientWidth,H=dock.clientHeight||66;if(!W)return;
 // Page content is cut off at the top edge of the bar, so nothing shows behind it, in its dip or below it.
 const sc=$('#screen');if(sc){const on=!dock.classList.contains('away');sc.classList.toggle('dockon',on);if(on)sc.style.setProperty('--dockcut',Math.max(0,sc.clientHeight-dock.offsetTop)+'px')}
 const R=28,c=W/2,a=66,d=42;
 p.setAttribute('d',`M${R} 0H${c-a}C${c-a+20} 0 ${c-42} ${d} ${c} ${d}C${c+42} ${d} ${c+a-20} 0 ${c+a} 0H${W-R}A${R} ${R} 0 0 1 ${W} ${R}V${H-R}A${R} ${R} 0 0 1 ${W-R} ${H}H${R}A${R} ${R} 0 0 1 0 ${H-R}V${R}A${R} ${R} 0 0 1 ${R} 0Z`);
 const dd=p.getAttribute('d');dock.querySelectorAll('.dsh,.drim').forEach(q=>q.setAttribute('d',dd));
 const g=dock.querySelector('.dkglass');if(g){g.style.webkitClipPath=g.style.clipPath=`path("${dd}")`}}
addEventListener('resize',()=>dockShape());
// The name box drops emojis as they're typed.
document.addEventListener('input',e=>{const t=e.target;if(t&&(t.id==='nm'||t.id==='pfname')){const v=t.value.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|\p{Emoji_Modifier}|\p{Regional_Indicator}/gu,'');if(v!==t.value)t.value=v}});
// Calm floating study doodles behind the main screens (graduation cap, open book and friends).
const DOODLE={
 cap:'<path d="M2 16 32 4l30 12-30 12z"/><path d="M14 21v12c0 4 8 8 18 8s18-4 18-8V21"/><path d="M58 18v14"/><path d="M55 32h6l-3 7z"/>',
 book:'<path d="M32 8C24 2 12 2 4 5v34c8-3 20-3 28 3 8-6 20-6 28-3V5c-8-3-20-3-28 3z"/><path d="M32 8v34M10 13c5-1 11-1 16 1M10 20c5-1 11-1 16 1M10 27c5-1 11-1 16 1M38 14c5-2 11-2 16-1M38 21c5-2 11-2 16-1M38 28c5-2 11-2 16-1"/>',
 pencil:'<path d="M10 54l4-14L44 10l10 10-30 30z"/><path d="M38 16l10 10M14 40l10 10"/>',
 bulb:'<path d="M32 6a18 18 0 0 0-10 33c3 2 4 5 4 8h12c0-3 1-6 4-8A18 18 0 0 0 32 6z"/><path d="M26 53h12M28 59h8"/>',
 atom:'<circle cx="32" cy="32" r="3"/><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)"/>',
 calc:'<rect x="14" y="6" width="36" height="52" rx="6"/><rect x="20" y="12" width="24" height="10" rx="2"/><path d="M22 32h2M31 32h2M40 32h2M22 41h2M31 41h2M40 41h2M22 50h2M31 50h2M40 50h2"/>',
 flask:'<path d="M26 6h12M28 6v16L12 52a5 5 0 0 0 4 7h32a5 5 0 0 0 4-7L36 22V6"/><path d="M18 42h28"/>',
 globe:'<circle cx="32" cy="32" r="24"/><path d="M8 32h48M32 8c8 8 8 40 0 48M32 8c-8 8-8 40 0 48"/>',
 ruler:'<rect x="4" y="22" width="56" height="20" rx="3" transform="rotate(-30 32 32)"/><path d="M18 36l-3-5M26 31l-2-3M33 27l-3-5M41 22l-2-3M48 18l-3-5" />',
 clock:'<circle cx="32" cy="32" r="24"/><path d="M32 18v14l9 6"/>',
 star:'<path class="fill" d="M32 4c2 14 12 24 26 28-14 2-24 12-26 26-2-14-12-24-26-26 14-4 24-14 26-28z"/>'};
const DOODLES=[['cap',6,5,50,0],['book',74,14,46,1],['bulb',84,36,32,2],['pencil',4,28,36,3],['atom',72,58,42,4],['calc',8,52,32,5],['flask',42,78,30,6],['globe',84,78,34,7],['ruler',36,40,40,8],['clock',48,10,26,9],['cap',58,30,34,15],['book',18,72,36,16],['bulb',26,16,26,17],['pencil',64,90,30,18],['atom',4,90,30,19],['globe',52,52,26,20],['flask',88,4,26,21],['calc',90,50,24,22],['star',62,6,16,10],['star',20,22,11,11],['star',88,62,13,12],['star',30,92,12,13],['star',54,64,10,14],['star',12,44,12,23],['star',78,28,10,24],['star',40,24,9,25]];
// The top of the screen (date, greeting, name and buttons) is kept clear of doodles so it doesn't feel crowded.
const DOODLEBG=`<div class="doodles" aria-hidden="true">${DOODLES.map(([k,x,y,s,i])=>`<svg class="dd ${k}" viewBox="0 0 64 64" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;--d:${11+(i*7)%9}s;--dl:${-(i*1.7)%9}s;--r:${i%2?-1:1}">${DOODLE[k]}</svg>`).join('')}</div>`;
// Intro: bigger, clearer doodles (like the splash) that draw themselves in, then float.
const OBDOOD=[['cap',8,9,40],['book',78,16,36],['atom',82,45,32],['pencil',5,40,30],['bulb',87,63,28],['globe',6,62,30],['flask',72,79,28],['calc',13,82,28],['clock',44,4,26],['ruler',34,77,30]];
function obDoodles(){const fresh=!st.obDrawn;st.obDrawn=1;return `<div class="obdd ${fresh?'fresh':''}" aria-hidden="true">${OBDOOD.map(([k,x,y,z],i)=>`<svg class="od ${k}" viewBox="0 0 64 64" style="left:${x}%;top:${y}%;width:${z}px;height:${z}px;--d:${7+(i*5)%6}s;--dl:${-(i*1.3)%6}s;--r:${i%2?-1:1};--w:${.2+i*.12}s">${DOODLE[k]}</svg>`).join('')}</div>`}
/* ADS (web): one slim Google AdSense banner above the dock on Home, Plan and Learn.
   Off until ADS.client and ADS.slot are filled in: AdSense needs StudyFlow on your own web address and an approved account.
   Never during focus, quizzes, Donxy, notes, lessons playing or the tour. SHS students and under-18s get non-personalised ads only. */
const ADS={client:'',slot:''};   // e.g. client:'ca-pub-1234567890123456', slot:'1234567890'
let ADS_ON=false;
function adSync(){const bar=$('#adbar');if(!bar)return;
  const show=!!(ADS.client&&ADS.slot)&&navigator.onLine&&st.stage==='app'&&['home','plan','learn'].includes(st.tab)&&!st.play&&!document.getElementById('tour')&&!$('#sheet').classList.contains('show');
  bar.hidden=!show;$('#screen').classList.toggle('hasad',show);if(!show||ADS_ON)return;ADS_ON=true;
  window.adsbygoogle=window.adsbygoogle||[];if(!aiOK())window.adsbygoogle.requestNonPersonalizedAds=1;
  const sc=document.createElement('script');sc.async=true;sc.crossOrigin='anonymous';sc.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+encodeURIComponent(ADS.client);document.head.appendChild(sc);
  bar.innerHTML=`<ins class="adsbygoogle" style="display:block;width:100%;height:60px" data-ad-client="${ADS.client}" data-ad-slot="${ADS.slot}" data-ad-format="horizontal" data-full-width-responsive="false"></ins>`;
  try{window.adsbygoogle.push({})}catch(e){}}
function render(){try{festRefresh()}catch(e){}try{setTimeout(clockGate,0)}catch(e){}if(st.stage==='app'&&D.qz&&!D.qz.done&&!st.qzLive){qzFinish('left');return}
 if(!$('#screen .doodles'))$('#screen').insertAdjacentHTML('afterbegin',DOODLEBG);renderDock();const inApp=st.stage==='app';$('#screen').classList.toggle('onb',!inApp);view.classList.toggle('noDock',!inApp);
 let h='';
 if(['setup','building','app','focus'].includes(st.stage)&&D.name&&(!canUse()||st.ageNote))h=ageScreen();
 else if(st.stage==='iosstart')h=iosStart();else if(st.stage==='intro')h=intro();else if(st.stage==='welcome')h=welcome();else if(st.stage==='name')h=nameScreen();else if(st.stage==='setup')h=setup();else if(st.stage==='building')h=building();
 else if(st.stage==='focus')h=focusScreen();else if(st.stage==='quiet')h=quiet();else if(st.stage==='quiz')h=quizScreen();else if(st.stage==='quizres')h=quizResults();
 else{h={home,plan:planScreen,learn,me,donxy:donxyScreen,solve:solveScreen}[st.tab]();
  // Holidays: the ribbon (or light string) has its own row at the top of every main page, so it never covers anything.
  if(['home','plan','learn','me'].includes(st.tab)&&!st.nv&&!st.sv&&!st.lv&&!st.addcls)h=festStrip()+h}
 const ci=$('#chatin'),showCi=inApp&&st.tab==='donxy'&&!st.play;ci.hidden=!showCi;$('#screen').classList.toggle('chat',showCi);
 if(showCi)$('#dq').placeholder=st.dmode?{explain:'Explain',quiz:'Quiz me',cards:'Flashcards',sum:'Summarise',doc:'Document',img:'Image'}[st.dmode]+(st.dmode==='doc'?': what should I write?':st.dmode==='img'?': what should I draw?':': which topic?'):'Ask Donxy anything…';
 // Setup pages: the intro's floating doodles behind, and each page's parts glide in like the intro.
 if(st.stage==='setup'){const k=st.sstep+'|'+(st.prog||'')+(st.progPick?1:0);h=`<div class="sfx" aria-hidden="true">${OBDOOD.map(([n,x,y,z],i)=>`<svg class="od ${n}" viewBox="0 0 64 64" style="left:${x}%;top:${y}%;width:${z}px;height:${z}px;--d:${7+(i*5)%6}s;--dl:${-(i*1.3)%6}s;--r:${i%2?-1:1}">${DOODLE[n]}</svg>`).join('')}</div><div class="sfxc ${setup.k!==k?'go':''}">${h}</div>`;setup.k=k}
 view.innerHTML=(st.stage==='focus'||st.stage==='intro'||st.stage==='welcome')?h:`<div class="pg">${h}</div>`+(inApp&&st.play?player():'');
 if(st.meSheet&&MESHEET[st.meSheet]&&$('#sheet').classList.contains('show')){const nm=$('#pfname')?.value;$('#sheetBody').innerHTML=sheetBody(MESHEET[st.meSheet]());if(nm!=null&&$('#pfname'))$('#pfname').value=nm};countUp(view);adSync()}
function go(t,...r){if(t!=='donxy'&&st.pf)pfSet(null);return go0(t,...r)}
function go0(tab){st.sv=null;st.nv=null;if(tab!=='donxy'&&DX.speaking!=null&&window.speechSynthesis){speechSynthesis.cancel();DX.speaking=null}if(tab!=='learn'){st.lv=null}st.play=null;st.tab=tab;st.addcls=false;st.stage='app';render();view.scrollTop=0}

/* =====================================================================
   EVENTS
   ===================================================================== */
function addSub(n){n=n.trim().replace(/\s+/g,' ');if(n.length<2)return;replan();if(!D.subs.some(x=>x.toLowerCase()===n.toLowerCase()))D.subs.push(n);save()}
document.addEventListener('change',e=>{if(e.target.id==='avfile'){avPhoto(e.target.files[0]);e.target.value=''}});
document.addEventListener('change',e=>{const d=e.target.dataset&&e.target.dataset.hsw;if(d!=null){const r=e.target.closest('.hxr');r.classList.toggle('off',!e.target.checked);if(!e.target.checked)r.classList.remove('open');hwkUpdate()}});
document.addEventListener('click',e=>{const t=e.target;if(t&&t.matches&&t.matches('.tbtn input')&&t.showPicker)try{t.showPicker()}catch(_){}});
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{const m=e.target.id&&/^h(\d)[ab]$/.exec(e.target.id);if(m){hrUpdate(+m[1]);if(+m[1]<5)document.querySelectorAll('.hrs-pre .on').forEach(q=>q.classList.remove('on'))}}));
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a,[data-act],[data-tab],[data-ptab],[data-scat]');if(!t)return;const d=t.dataset;
 if(e.target===$('#sheet')){closeSheet();return}
 if(slvClick(d)||tourClick(d)||clockClick(d)||lpClick(d)||notesClick(d)||remClick(d)||nListenClick(d)||slidesClick(d,t)||dxClick(d))return;
 if(d.tab){go(d.tab);return}
 if(d.sub){const n=d.sub;D.subs.includes(n)?D.subs=D.subs.filter(x=>x!==n):D.subs.push(n);replan();save();render();return}
 if(d.addall){const l=d.addall==='jhs'?CAT.jhs:d.addall==='core'?SHSCORE:PROG[st.prog]||[];l.forEach(addSub);render();notify('Courses added','Tap any to remove it');return}
 if(d.scat){st.scat=d.scat;render();return}
 if(d.prog!==undefined){st.prog=d.prog||null;st.progPick=false;st.progOther=false;render();return}
 if(d.ttday){const i=+d.ttday;st.ttDays=st.ttDays.includes(i)?st.ttDays.filter(x=>x!==i):[...st.ttDays,i];if(!st.ttDays.length)st.ttDays=[i];render();return}
 if(d.delclass){D.classes=D.classes.filter(c=>c.id!=d.delclass);replan();save();render();return}
 if(d.len){D.sessLen=+d.len;replan();save();document.querySelectorAll('[data-len]').forEach(b=>b.classList.toggle('on',+b.dataset.len===D.sessLen));return}
 if(d.qts){if(d.qts==='off')D.qt.on=false;else{D.qt.on=true;D.qt.set=true;D.qt.time=d.qts}save();render();return}
 if(d.focus){const [s,a,m]=d.focus.split('|');closeSheet();startFocus(s,+a,+m);return}
 if(d.fdur&&st.focus){st.focus.m=+d.fdur;st.focus.left=st.focus.m*60;try{navigator.vibrate?.(8)}catch(e){}render();return}
 if(d.memdel!=null){D.memory.splice(+d.memdel,1);save();render();return}
 if(d.rate){finishFocus(d.rate);return}
 if(d.day){st.day=+d.day;render();return}
 if(d.salah){const ed=!!$('#h0a'),inSheet=$('#sheet')?.classList.contains('show');if(ed)readHours();D.salah=d.salah;save();replan();
   if(inSheet&&ed)hoursSheet();else if(inSheet)faithAsk();else{const y=view.scrollTop;render();view.scrollTop=y}return}
 if(d.church){const ed=!!$('#h0a'),inSheet=$('#sheet')?.classList.contains('show');if(ed)readHours();applyChurch(d.church);replan();
   if(inSheet&&ed)hoursSheet();else if(inSheet)faithAsk();else{const y=view.scrollTop;render();view.scrollTop=y}return}
 if(d.hpre){const [a,b]=d.hpre.split('-').map(Number);document.querySelectorAll('.hrs-pre [data-hpre]').forEach(q=>q.classList.toggle('on',q.dataset.hpre===d.hpre));for(let i=0;i<5;i++){const x=$('#h'+i+'a'),y=$('#h'+i+'b'),c=$('#h'+i+'on');if(x){x.value=hm(a);y.value=hm(b);c.checked=true;x.closest('.hxr').classList.remove('off');hrUpdate(i)}}toast('Mon–Fri set to '+t12(a)+' – '+t12(b));return}
 if(d.pd!=null){st.pd=+d.pd;const sx=($('#pdates')||{}).scrollLeft||0,y=view.scrollTop;render();const p=$('#pdates');if(p){p.scrollLeft=sx;const b=p.querySelector('.on');if(b&&(b.offsetLeft<p.scrollLeft||b.offsetLeft+b.offsetWidth>p.scrollLeft+p.clientWidth))p.scrollTo({left:b.offsetLeft-20,behavior:'smooth'})}view.scrollTop=y;return}
 if(d.ptab){st.ptab=d.ptab;render();return}
 if(d.taskdone){const x=D.tasks.find(x=>x.id==d.taskdone);if(x){x.done=!x.done;if(x.done){D.xp+=15;notify('Nice! +15 XP',x.title)}}save();render();return}
 if(d.mode){D.mode=d.mode;save();applyLook();render();return}
 if(d.dm!==undefined){D.dm=+d.dm;save();applyLook();render();return}
 if(d.qth!==undefined){QT.theme=+d.qth<0?null:+d.qth;if(QT.theme!==null)QT.cur=qtRandom();render();return}
 if(d.qtm){clearInterval(QT.timer);QT.timer=null;QT.mins=+d.qtm;QT.left=QT.mins*60;render();return}
 if(d.qtv!==undefined){QT.cur=+d.qtv;render();view.scrollTop=0;return}
 if(d.lxrow!=null){lxToggle(d.lxrow);return}
 if(d.lf){st.lf=d.lf;const y=view.scrollTop;render();view.scrollTop=y;return}
 if(d.lsub){openLessons(d.lsub,d.lq,d.ll,d.lauto==='1');return}
 if(d.shsyr){D.shsYear=+d.shsyr;save();const y=view.scrollTop;render();view.scrollTop=y;return}
 if(d.olopen){if(!t.closest('.olrows'))st.olList=false;olSheet(d.olopen);return}
 if(d.olup){olUpload(d.olup);return}
 if(d.olsave){olSet(d.olsave,olFromText($('#oltx')?.value||''));return}
 if(d.oldel){delete D.outlines[d.oldel];save();closeSheet();render();toast('Outline removed');if(st.olList)setTimeout(olList,380);return}
 if(d.vplay!==undefined){const L=st.lv;playVideo((L.saved?D.savedVids:L.items)[+d.vplay]);return}
 if(d.vsave!==undefined){const L=st.lv,v=(L.saved?D.savedVids:L.items)[+d.vsave];toggleSaveVid(v);return}
 if(d.hq){st.dmode=d.hq;go('donxy');setTimeout(()=>$('#dq')?.focus(),200);return}
 if(d.tick){const k=d.tick;if(D.done[k])delete D.done[k];else{D.done[k]=true;D.xp+=5;t.closest('.tc')?.classList.add('pop')}save();setTimeout(render,D.done[k]?380:0);return}
 if(d.mlearn){closeSheet();st.lf=d.mlearn;go('learn');return}
 if(d.mtab){st.mSel=d.mtab;const card=t.closest('.mdash');if(card){const tmp=document.createElement('div');tmp.innerHTML=masteryCard();const nc=tmp.querySelector('.mdash');const sx=card.querySelector('.mtabs').scrollLeft;nc.classList.add('noin');card.replaceWith(nc);nc.querySelector('.mtabs').scrollLeft=sx;countUp(nc);try{navigator.vibrate&&navigator.vibrate(6)}catch(e){}}return}
 if(d.mdet){mDetail(d.mdet);return}
 if(d.mcrange){st.mRange=+d.mcrange;mCompare();return}
 if(d.mcl){const box=$('#sheetBody .mcmp');const on=t.closest('.mcrow').classList.contains('sel');if(on){mDetail(d.mcl);return}
  box.querySelectorAll('.mcrow').forEach(r=>r.classList.toggle('sel',r.dataset.mcl===d.mcl));box.classList.add('focus');box.querySelectorAll('.mcl').forEach(p=>p.classList.toggle('hl',p.dataset.l===d.mcl));try{navigator.vibrate&&navigator.vibrate(6)}catch(e){};return}
 if(d.mrange){st.mRange=+d.mrange;const card=t.closest('.mdash');if(card){const tmp=document.createElement('div');tmp.innerHTML=masteryCard();const nc=tmp.querySelector('.mdash');const sx=card.querySelector('.mtabs').scrollLeft;nc.classList.add('noin');card.replaceWith(nc);nc.querySelector('.mtabs').scrollLeft=sx;countUp(nc)}return}
 if(d.mbar){const b=t.closest('.mbar');if(b.classList.contains('peek')){mDetail(d.mbar);return}document.querySelectorAll('.mbar.peek').forEach(x=>x.classList.remove('peek'));b.classList.add('peek');try{navigator.vibrate&&navigator.vibrate(6)}catch(e){};return}
 if(d.mquiz){closeSheet();setTimeout(()=>qzPick(d.mquiz),250);return}
 if(d.msel){st.mSel=d.msel;const card=t.closest('.mchart');if(card){const x=card.querySelectorAll('.mcol');x.forEach(b=>b.classList.toggle('on',b.dataset.msel===d.msel));const tmp=document.createElement('div');tmp.innerHTML=masteryCard();card.querySelector('.mcsel').outerHTML=tmp.querySelector('.mcsel').outerHTML}return}
 if(qzClick(d))return;
 if(d.faith){setFaith(d.faith);return}
 if(d.obgo!=null&&st.stage==='intro'){const j=+d.obgo;st.obDir=j<st.ob?'fl':'fr';st.ob=j;render();autoOb();return}
 if(d.qtar!=null){QT.ar=d.qtar==='1';render();return}
 if(d.mes){meSheet(d.mes);return}
 if(d.dxstyle){dxSetStyle(d.dxstyle,true);render();scrollChat();return}
 if(d.dxsset){const was=D.dxStyle;dxSetStyle(d.dxsset);if(st.meSheet==='dxs')meSheet('dxs');else closeSheet();render();if(was!==D.dxStyle)toast(`Donxy is now ${dxSty()[2]} ${dxSty()[1]}`);return}
 if(d.avset!==undefined){const v=d.avset;D.avatar=v==='-1'?null:v[0]==='a'?{k:'a',v:+v.slice(1)}:{k:'e',v:+v};save();render();
  if(v==='-1')toast('Picture removed');return}
 if(d.dmode){if(d.dmode==='quiz'){qzPick();return}st.dmode=st.dmode===d.dmode?null:d.dmode;render();return}
 if(d.ask){dxAsk(d.ask);return}
 if(d.pic!==undefined){showPic(+d.pic);return}
 if(d.rep!==undefined){const k=+d.rep,a=st.chat[k][1].replace(/<br>/g,'\n').replace(/<[^>]+>/g,''),q=(st.chat[k-1]||[])[1]||'';window.open('https://wa.me/233537436423?text='+encodeURIComponent('StudyFlow: report a Donxy answer (iPhone)\n\nQuestion: '+q.slice(0,300)+'\n\nAnswer: '+a.slice(0,600)+'\n\nWhat is wrong: '),'_blank','noopener');return}
 const a=d.act;if(!a)return;
 if(t.closest&&t.closest('.qadd')&&a!=='addtask')closeSheet();
 switch(a){
  case 'nudgetog':D.nudges=D.nudges===false;save();if(st.meSheet==='rem')meSheet('rem');toast(D.nudges?'Encouraging messages on':'Encouraging messages off');break;
  case 'faithask':faithAsk();break;
  case 'devphoto':devPhoto();break;
  case 'shback':closeSheet();break;
  case 'pfdone':if(pfCommit()){st.meSheet=null;closeSheet()}break;
  case 'dxstyle':st.meSheet=null;sheet(dxStyleSheet());break;
  case 'slopen2':st.tab='home';st.sv={};st.stage='app';render();view.scrollTop=0;break;
  case 'lvback':st.lv=null;render();break;
  case 'lvretry':if(st.lv)openLessons(st.lv.sub,st.lv.q.slice(st.lv.sub.length+1),st.lv.label);break;
  case 'lvsaved':st.lv={saved:true,sub:'',q:'',label:'Saved lessons'};render();view.scrollTop=0;break;
  case 'vclose':st.play=null;render();break;
  case 'vsavecur':toggleSaveVid(st.play);break;
  case 'dxretry':DX.state='check';render();dxCheck().then(()=>{render();dxDock()});break;
  case 'dxget':go('donxy');break;
  case 'age18':D.adult=true;D.level='uni';save();dock.innerHTML='';render();view.scrollTop=0;break;
  case 'ageunder':D.adult=false;D.level='uni';st.ageNote=1;save();dock.innerHTML='';render();break;
  case 'agego':st.ageNote=0;render();view.scrollTop=0;break;
  case 'agereset':delete D.adult;st.ageNote=0;save();render();break;
  case 'lvluni':D.level='uni';save();render();view.scrollTop=0;break;
  case 'lvlshs':D.level='shs';delete D.adult;st.prog=null;save();dock.innerHTML='';render();view.scrollTop=0;break;
  case 'lvlchange':closeSheet();sheet(`<b class="shtt">School level</b><p class="mute" style="font-size:13px;margin:4px 0 12px">You're set up for <b>${isSHS()?'Senior High School':'university'}</b>. Your plan, timetable, tasks and notes stay as they are.</p>
   <div class="set in"><button data-act="lvlpick" data-lv="uni"><span class="ml">University or college</span><span class="v">${isSHS()?'':'✓'}</span></button><button data-act="lvlpick" data-lv="shs"><span class="ml">Senior High School</span><span class="v">${isSHS()?'✓':''}</span></button></div>`);break;
  case 'lvlpick':{const lv=e.target.closest('[data-lv]').dataset.lv;closeSheet();if(lv==='shs'){D.level='shs';delete D.adult}else{D.level='uni';delete D.adult}save();dock.innerHTML='';if(st.tab==='donxy')st.tab='home';render();break}
  case 'dxattach':$('#dqf').click();break;
  case 'dxsend':{const q=$('#dq');const v=q.value;q.value='';dxSend(v);q.blur();break}
  case 'pfclear':pfSet(null);break;
  case 'obnext':if(st.ob<OB.length-1){st.ob++;st.obDir='fr';render();autoOb()}else{D.introSeen=true;save();st.stage='welcome';render()}break;
 case 'obgoX':break;
  case 'obprev':if(st.ob>0){st.ob--;st.obDir='fl';render();autoOb()}break;
  case 'skip':D.introSeen=true;save();st.stage='welcome';render();break;
  case 'welcome':D.introSeen=true;save();st.stage='name';render();setTimeout(()=>$('#nm')?.focus(),300);break;
  case 'name':{const v=cleanName($('#nm').value);if(!v){toast('Type your first name using letters only');$('#nm').focus();return}D.name=v;save();st.stage='setup';st.sstep=0;render();break}
  case 'progother':{const q=($('#progq')?.value||'').trim();if(q.length>=3){progAdd(q);break}st.progOther=true;st.progPick=false;render();break}
  case 'progchange':st.prog=null;st.progOther=false;st.progPick=true;render();break;
  case 'addsub':{const v=$('#subq')?.value||'';addSub(v);render();break}
  case 'obback':if(st.ob>0){st.ob--;st.obDir='fl';render();autoOb()}break;
  case 'nameback':{const v=cleanName($('#nm')?.value);if(v){D.name=v;save()}st.stage='welcome';render();break}
  case 'lvlback':st.stage='name';render();setTimeout(()=>$('#nm')?.focus(),300);break;
  case 'ageback':delete D.level;delete D.adult;save();render();view.scrollTop=0;break;
  case 'sback0':{const list=((!st.prog&&!st.progOther&&!D.subs.length)||st.progPick)&&!st.progBusy;
   if(!list){st.progOther=false;st.progPick=true}else{st.progPick=false;st.prog=null;if(D.level==='uni')delete D.adult;else{delete D.level;D.subs=[]}save()}render();view.scrollTop=0;break}
  case 'sback':st.sstep--;render();view.scrollTop=0;break;
  case 'snext':if(st.sstep===0&&!D.subs.length){notify('Add at least one subject','Search, or tap a level below.');return}if(st.sstep===2)readHours();st.sstep++;render();view.scrollTop=0;break;
  case 'ttlater':if(st.stage==='setup'){st.sstep=2;render();view.scrollTop=0}break;
  case 'addclass':{const sub=($('#csub').value||'').trim(),s=$('#cs').value,e2=$('#ce').value;if(!sub||!s||!e2||toM(e2)<=toM(s)){notify('Check the class','Pick a subject and an end time after the start.');return}
   if(!D.subs.includes(sub))addSub(sub);st.ttDays.forEach(dd=>D.classes.push({id:Date.now()+dd,d:dd,s,e:e2,sub,room:($('#croom').value||'').trim()}));st.lastEnd=e2;replan();save();render();notify('Class added',sub+' · '+st.ttDays.map(i=>DAYS[i]).join(', '));break}
  case 'build':readHours();save();st.stage='building';render();BSTEPS.forEach((x,i)=>setTimeout(()=>{const li=$(`[data-bs="${i}"]`);if(!li)return;li.classList.remove('now');li.classList.add('done');const nx=$(`[data-bs="${i+1}"]`);if(nx)nx.classList.add('now');else{const h=$('#bhd');if(h)h.textContent='Your week is ready'}},450+i*480));
   setTimeout(()=>{D.setupDone=true;setTimeout(()=>typeof qzBankFill==='function'&&qzBankFill(),15000);save();go('home');confetti();if(!D.tourDone)setTimeout(startTour,1200);else if(IOS&&!STANDALONE&&!D.installSeen)setTimeout(installSheet,900)},2600);break;
  case 'start':break;
  case 'quickfocus':if(!D.subs.length){notify('Add subjects first','Go to Me → Subjects.');go('me');return}
   {const nx=nextSession();
    sheet(`<b style="font-size:18px">Focus</b><p class="mute" style="font-size:13px;margin:4px 0 10px">${nx?'Start your next session, or pick any subject.':'Pick a subject to study now.'}</p>${nx?`<button class="pill full" style="margin-bottom:12px" data-focus="${esc(nx.sub)}|${nx.s}|${nx.m}">${ic('play',16)} ${esc(nx.sub)} · ${nx.m} min</button>`:''}<div class="chips" style="flex-wrap:wrap">${D.subs.map(s=>`<button class="chip" data-focus="${esc(s)}|-1|${D.sessLen}">${esc(s)}</button>`).join('')}</div>`)}break;
  case 'fpause':{const f=st.focus;if(ftimer){clearInterval(ftimer);ftimer=null;f.endsAt=null}else{f.endsAt=Date.now()+f.left*1000;ftimer=setInterval(ftick,1000)}render();break}
  case 'freset':clearInterval(ftimer);ftimer=null;st.focus.left=st.focus.m*60;st.focus.endsAt=null;render();break;
  case 'fdone':clearInterval(ftimer);ftimer=null;if(st.focus.endsAt)st.focus.left=Math.max(0,Math.round((st.focus.endsAt-Date.now())/1000));st.focus.endsAt=null;
   if(st.focus.m*60-st.focus.left<120){st.focus=null;st.stage='app';render();notify('Session ended','Too short to count. Try again when you\'re ready.')}else rateSheet();break;
  case 'fexit':clearInterval(ftimer);ftimer=null;st.focus=null;st.stage='app';render();break;
  case 'addcls':st.addcls=true;st.ptab='time';render();view.scrollTop=0;break;
  case 'newsem':newSemSheet();break;
  case 'festtog':D.festive=D.festive===false;save();FEST_DAY='';render();toast(D.festive===false?'Festive looks off':'Festive looks on: StudyFlow dresses up for holidays');break;
  case 'salrem':D.salahRem=D.salahRem===false;save();render();if(D.salahRem!==false)toast('Prayer reminders on: 10 minutes before each prayer');break;
  case 'salics':salahIcs();closeSheet();toast('Tap Add All in Calendar');break;
  case 'newsemgo':newSemGo();break;
  case 'addcls2':st.tab='plan';st.addcls=true;st.stage='app';render();view.scrollTop=0;break;
  case 'closeadd':st.addcls=false;render();break;
  case 'quickadd':quickAdd();break;
  case 'ollist':olList();break;
  case 'askdx':closeSheet();go('donxy');setTimeout(()=>$('#dq')?.focus(),250);break;
  case 'addtask':taskSheet();break;
  case 'savetask':{const tt=$('#tt').value.trim();if(!tt){$('#tt').focus();return}D.tasks.push({id:Date.now(),title:tt,sub:$('#tsub')?.value||'',due:$('#tdue').value||todayStr(),done:false});save();closeSheet();render();notify('Task added',tt);break}
  case 'totasks':st.tab='plan';st.ptab='tasks';render();break;
  case 'editdone':st.editing=false;go('me');notify('Subjects saved','Your plan has been updated.');break;
  case 'editsubs':st.stage='setup';st.sstep=0;st.editing=true;render();view.scrollTop=0;break;
  case 'hours':hoursSheet();break;
  case 'savehours':readHours();save();closeSheet();render();notify('Study hours saved','Your plan has been updated.');break;
  case 'ics':exportIcs();break;
  case 'icsshare':navigator.share({files:[exportIcs.file],title:'StudyFlow reminders'}).catch(()=>{});break;
  case 'install':installSheet();break;
  case 'howto':howtoSheet();break;
  case 'mcompare':mCompare();break;
  case 'mall':st.mAll=!st.mAll;{const y=view.scrollTop;render();view.scrollTop=y}break;
  case 'minfo':sheet(`<b class="shtt">How to read your progress</b><div class="mhow">${[['<svg viewBox="0 0 24 8" width="22" height="8"><path d="M1 6 C7 6 9 2 13 3 S19 2 23 1" fill="none" stroke="'+CLC('#6A3CF5')+'" stroke-width="2.6" stroke-linecap="round"/></svg>','The solid line','Your mastery each day this week. Higher means you know the course better.'],['<svg viewBox="0 0 24 8" width="22" height="8"><path d="M1 6 C7 6 9 3 13 4 S19 4 23 3" fill="none" stroke="'+CLC('#9A92B8')+'" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0.1 4.5"/></svg>','The dotted line','Last week, for comparison. Solid line above dotted line = you\'re improving.'],['','Touch the chart','See the exact % for any day.'],['▲▼','The arrows','How much a course went up or down this week.'],['','Compare all courses','See every course on one chart and which ones are falling behind.']].map(([i,h,b])=>`<div class="mhw"><span>${i}</span><div><b>${h}</b><small>${b}</small></div></div>`).join('')}</div><p class="mute" style="font-size:12.5px;margin-top:12px">Mastery grows when you finish focus sessions and answer Donxy\'s quiz questions correctly.</p><button class="pill full" style="margin-top:12px" data-act="closesheet">Got it</button>`);break;
  case 'mall':{st.mAll=!st.mAll;const y=view.scrollTop;render();view.scrollTop=y;break}
  case 'installhide':D.installHide=true;save();render();break;
  case 'iosgot':D.howtoSeen=true;save();st.iosDone=true;render();break;
  case 'iossafari':D.howtoSeen=true;save();st.iosDone=false;st.stage=D.name?'setup':(D.introSeen?'welcome':'intro');render();if(st.stage==='intro')setTimeout(autoOb,1500);break;
  case 'closesheet':closeSheet();break;
  case 'ambtog':D.calm=!D.calm;save();applyLook();render();break;
  case 'memtoggle':D.memOn=!D.memOn;save();render();break;
  case 'memclear':D.memory=[];save();render();notify('Donxy forgot everything','Your chats are still in History.');break;
  case 'backup':backup();break;
  case 'restore':restore();break;
  case 'reset':if(confirm('Delete all your StudyFlow data from this phone? This removes your subjects, timetable, notes, chats, Donxy\'s memory, slides and progress, and can\'t be undone.')){
    // Nothing may save again while we clear (leaving the page used to write the old data straight back).
    WIPING=true;clearInterval(ftimer);try{Object.keys(localStorage).filter(k=>k===KEY||/^sf-|^studyflow/.test(k)).forEach(k=>localStorage.removeItem(k))}catch(e){}
    try{indexedDB.deleteDatabase('sf-slides')}catch(e){}
    try{CHS.db&&CHS.db.then(x=>x.close()).catch(()=>{});indexedDB.deleteDatabase('sf-chats')}catch(e){}
    try{caches&&caches.keys().then(ks=>ks.filter(k=>/pics|img/i.test(k)).forEach(k=>caches.delete(k)))}catch(e){}
    setTimeout(()=>location.replace(location.pathname),150)}break;
  case 'qtopen':if(!qtOn()){faithAsk();break}QT.cur=null;st.stage='quiet';render();view.scrollTop=0;if(!D.qt.set)setTimeout(qtPick,500);break;
  case 'qtclose':clearInterval(QT.timer);QT.timer=null;st.stage='app';render();break;
  case 'qtnext':QT.cur=qtRandom();render();break;
  case 'qttoday':QT.cur=qtToday();render();break;
  case 'qtfav':{const i=QT.cur,f=D.qt.favs;f.includes(i)?D.qt.favs=f.filter(x=>x!==i):f.push(i);save();render();break}
  case 'qtshare':{const v=QV()[QT.cur],tx='“'+v[1]+'”\n'+v[0]+' (WEB)';if(navigator.share)navigator.share({text:tx}).catch(()=>{});else{navigator.clipboard?.writeText(tx);notify('Verse copied','Paste it anywhere to share')}break}
  case 'qtread':qtRead();break;
  case 'qtgo':if(QT.timer){clearInterval(QT.timer);QT.timer=null}else{if(QT.left<=0)QT.left=QT.mins*60;QT.timer=setInterval(qtTick,1000)}render();break;
  case 'qttog':if(!D.qt.on&&!D.qt.set){qtPick();return}D.qt.on=!D.qt.on;save();render();break;
  case 'qtpick':qtPick();break;
  case 'qtset':D.qt.time=$('#qttime').value||D.qt.time;D.qt.on=true;D.qt.set=true;save();closeSheet();render();notify('Quiet time set','Add it to your Calendar for a daily reminder.');break;
 }
});
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
document.addEventListener('input',e=>{if(e.target.id==='progq'){progFilter(e.target.value);return}if(e.target.id!=='subq')return;const q=e.target.value.trim(),r=$('#subres');if(!r)return;if(!q){r.innerHTML='';return}
 const m=ALLSUBS.filter(n=>n.toLowerCase().includes(q.toLowerCase())).slice(0,12);
 r.innerHTML=`<div class="chips" style="flex-wrap:wrap;margin-top:10px">${m.map(n=>`<button class="chip ${D.subs.includes(n)?'on':''}" data-sub="${esc(n)}">${D.subs.includes(n)?'✓ ':''}${esc(n)}</button>`).join('')}${m.some(n=>n.toLowerCase()===q.toLowerCase())||q.length<2?'':`<button class="chip" data-act="addsub">+ Add "${esc(q)}"</button>`}</div>`});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;if(e.target.id==='subq'){addSub(e.target.value);render();setTimeout(()=>$('#subq')?.focus(),0)}if(e.target.id==='nm')$('[data-act=name]')?.click();if(e.target.id==='pfname'){e.preventDefault();$('[data-act=pfdone]')?.click()}if(e.target.id==='dq'){const v=e.target.value;e.target.value='';e.target.blur();dxSend(v)}});
// timers keep the right time if the phone sleeps
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&st.focus?.endsAt)ftick();if(!document.hidden&&st.stage==='app')render()});

/* living background: follows the finger, drifts with scroll */
(()=>{const sc=$('#screen'),amb=$('#amb');let raf=0,last=null,hide;
 function setP(e){const r=sc.getBoundingClientRect();last=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;amb.style.setProperty('--mx',((last[0]-.5)*2).toFixed(3));amb.style.setProperty('--my',((last[1]-.5)*2).toFixed(3));amb.style.setProperty('--gx',(last[0]*100).toFixed(1)+'%');amb.style.setProperty('--gy',(last[1]*100).toFixed(1)+'%')})}
 sc.addEventListener('pointermove',e=>{if(D.calm)return;setP(e);amb.classList.add('touch');clearTimeout(hide);hide=setTimeout(()=>amb.classList.remove('touch'),1400)},{passive:true});
 sc.addEventListener('pointerdown',e=>{if(D.calm)return;setP(e);amb.classList.add('touch');clearTimeout(hide);hide=setTimeout(()=>amb.classList.remove('touch'),1400)},{passive:true});
 view.addEventListener('scroll',()=>amb.style.setProperty('--sy',Math.min(view.scrollTop,900)),{passive:true});
})();

/* offline support */
if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{}));
  // Updates arrive without the student doing anything. Each time StudyFlow comes on screen it asks for a new version (at most once a
  // minute). Once a new version is installed the app restarts on the same tab, but only at a quiet moment: never while typing, timing
  // a focus session, taking a quiz or with a sheet open. If the update lands mid-use it waits until the app next comes on screen.
  let upAt=0,shownAt=Date.now(),hadCtl=!!navigator.serviceWorker.controller,ready=false,reloading=false;
  const upChk=()=>{if(Date.now()-upAt<60e3)return;upAt=Date.now();navigator.serviceWorker.getRegistration().then(r=>r&&r.update()).catch(()=>{})};
  const busy=()=>{const a=document.activeElement;return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.value)||!!st.focus?.endsAt||!!(D.qz&&!D.qz.done)||!!$('#sheet.show')};
  const restart=()=>{if(reloading||busy())return;reloading=true;try{sessionStorage.setItem('sf-tab',st.tab);sessionStorage.setItem('sf-upd','1')}catch(e){}location.reload()};
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;shownAt=Date.now();if(ready)restart();else upChk()});
  setInterval(()=>{if(document.visibilityState==='visible')upChk()},20*60e3);
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!hadCtl){hadCtl=true;return}ready=true;if(Date.now()-shownAt<45e3)restart()})}
// After an update restart: back to the same tab, with a short note so the restart isn't a surprise
try{const t=sessionStorage.getItem('sf-tab'),u=sessionStorage.getItem('sf-upd');sessionStorage.removeItem('sf-tab');sessionStorage.removeItem('sf-upd');
  if(t&&st.stage==='app'&&/^(home|plan|learn|me|solve|donxy)$/.test(t)&&st.tab!==t){st.tab=t;render()}
  if(u)setTimeout(()=>notify('StudyFlow updated','You have the newest version.'),600)}catch(e){}

(()=>{const vv=window.visualViewport,sc=$('#screen');if(!vv)return;
  const fit=()=>{const kb=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);sc.style.setProperty('--kb',kb+'px');sc.classList.toggle('typing',kb>80)};
  vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit)})();
applyLook();$('#chatin .send').innerHTML=ic('send',18,2.4);$('#chatin .clip').innerHTML=ic('clip',20,2.2);
$('#dqf').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;
  if(f.size>15e6){toast('That file is too big. Try a smaller one.');return}pfSet(f);setTimeout(()=>$('#dq')?.focus(),50)});render();splash();if(st.stage==='app'&&D.setupDone&&!D.tourDone)setTimeout(startTour,2600);if(st.stage==='intro')setTimeout(autoOb,3600);dxCheck().then(()=>{if(st.stage==='app')render();dxDock()});
if(DBG)Object.assign(window,{DX,getD:()=>D,DX_COOL,DX_MODELS,refreshDx,render,st,setYT:k=>{YT_WEB_KEY=k},dxCheck,fmt,tidyAnswer,ics,exportIcs,dxOffTopic,memAdd,DX_PROMPT,redact,dxAsk,DX_HARD,picFind,mdToPdf,srcNasa,imgParse,picScore,picCheck,svgFit});

}
