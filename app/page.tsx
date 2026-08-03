import type { Metadata } from 'next'

export const metadata: Metadata = {
  "title": "supapaint — Turn your business into software",
  "alternates": {
    "canonical": "https://supapaint.com"
  },
  "openGraph": {
    "title": "supapaint — Turn your business into software",
    "type": "website",
    "url": "https://supapaint.com",
    "images": [
      "https://supapaint.com/og.jpg"
    ]
  },
  "twitter": {
    "card": "summary_large_image",
    "site": "@supapainthq",
    "title": "supapaint — Turn your business into software",
    "images": [
      "https://supapaint.com/og.jpg"
    ]
  }
}

export default function Home() {
  return (
    <>

    <div hidden={true}></div>
    
    <div className="relative z-10 flex min-h-screen flex-col overflow-x-clip bg-sand-1">
        <div>
            <div className="fixed inset-x-0 top-0 z-40 bg-sand-1 transition-transform duration-300">
                <header className="relative flex items-center justify-between px-5 py-5 lg:px-8"><a aria-label="supapaint home" href="/"><svg xmlns="http://www.w3.org/2000/svg" width="524" height="127" viewBox="0 0 524 127" fill="none" className="h-[26px] w-[107.28px] text-black"><path d="M0.768 84.96L13.248 74.112C15.488 77.248 18.176 79.616 21.312 81.216C24.448 82.816 27.456 83.616 30.336 83.616C33.792 83.616 36.288 83.104 37.824 82.08C39.424 80.992 40.224 79.648 40.224 78.048C40.224 76.448 39.488 75.2 38.016 74.304C36.608 73.344 33.408 71.904 28.416 69.984L19.872 66.72C14.56 64.672 10.624 62.144 8.064 59.136C5.568 56.128 4.32 52.16 4.32 47.232C4.32 41.152 6.784 36.192 11.712 32.352C16.64 28.512 22.912 26.592 30.528 26.592C41.6 26.592 50.656 30.784 57.696 39.168L45.6 49.44C40.352 43.36 34.464 40.32 27.936 40.32C25.824 40.32 24.128 40.8 22.848 41.76C21.568 42.656 20.928 43.872 20.928 45.408C20.928 47.008 21.472 48.352 22.56 49.44C23.712 50.464 25.888 51.52 29.088 52.608L38.784 55.968C45.184 58.208 49.856 60.896 52.8 64.032C55.744 67.104 57.216 71.136 57.216 76.128C57.216 82.464 54.816 87.648 50.016 91.68C45.216 95.712 38.528 97.728 29.952 97.728C24.384 97.728 18.976 96.608 13.728 94.368C8.48 92.128 4.16 88.992 0.768 84.96ZM122.213 28.224V66.816C122.213 77.376 119.845 85.152 115.109 90.144C110.437 95.136 103.141 97.632 93.2205 97.632C83.1725 97.632 75.9725 95.104 71.6205 90.048C67.3325 84.992 65.1885 77.184 65.1885 66.624V28.224H81.3165V67.584C81.3165 73.408 82.3725 77.504 84.4845 79.872C86.5965 82.24 89.6045 83.424 93.5085 83.424C97.7325 83.424 100.869 82.24 102.917 79.872C105.029 77.504 106.085 73.376 106.085 67.488V28.224H122.213ZM132.97 28.224H162.154C171.946 28.224 178.954 30.176 183.178 34.08C187.21 37.856 189.226 43.392 189.226 50.688C189.226 57.792 186.954 63.424 182.41 67.584C178.122 71.616 171.53 73.632 162.634 73.632H149.098V96H132.97V28.224ZM149.098 41.664V60.192H159.466C164.65 60.192 168.202 59.328 170.122 57.6C171.658 56.128 172.426 53.952 172.426 51.072C172.426 47.808 171.434 45.408 169.45 43.872C167.466 42.4 164.234 41.664 159.754 41.664H149.098ZM249.93 96H232.554L228.138 82.56H204.138L199.626 96H182.25L207.498 28.224H225.738L249.93 96ZM207.402 70.464H224.682C220.65 58.368 217.834 49.504 216.234 43.872C215.018 47.84 212.074 56.704 207.402 70.464ZM255.314 28.224H284.498C294.29 28.224 301.298 30.176 305.522 34.08C309.554 37.856 311.57 43.392 311.57 50.688C311.57 57.792 309.298 63.424 304.754 67.584C300.466 71.616 293.874 73.632 284.978 73.632H271.442V96H255.314V28.224ZM271.442 41.664V60.192H281.81C286.994 60.192 290.546 59.328 292.466 57.6C294.002 56.128 294.77 53.952 294.77 51.072C294.77 47.808 293.778 45.408 291.794 43.872C289.81 42.4 286.578 41.664 282.098 41.664H271.442ZM372.274 96H354.898L350.482 82.56H326.482L321.97 96H304.594L329.842 28.224H348.082L372.274 96ZM329.746 70.464H347.026C342.994 58.368 340.178 49.504 338.578 43.872C337.362 47.84 334.418 56.704 329.746 70.464ZM394.361 28.224V96H377.657V28.224H394.361ZM405.126 28.224H422.502C436.07 51.904 444.102 66.4 446.598 71.712C446.15 65.888 445.926 51.392 445.926 28.224H462.054V96H444.678C433.414 76.48 425.478 62.208 420.87 53.184C421.126 59.392 421.254 73.664 421.254 96H405.126V28.224ZM503.918 96H487.214V41.664H469.262V28.224H521.966V41.664H503.918V96Z" fill="currentcolor" /></svg></a>
                    <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[11.745px] rounded-lg p-2 lg:flex">
                        <a className="text-[14.681px] font-semibold leading-none capitalize tracking-[-0.4404px] text-black whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="/product">Product</a><a className="text-[14.681px] font-semibold leading-none capitalize tracking-[-0.4404px] text-black whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="/careers">Careers</a></nav>
                    <div className="hidden items-center gap-[11.745px] lg:grid lg:grid-cols-2"><a href="mailto:hello@supapaint.com" className="flex items-center justify-center rounded-full p-[11.745px] text-[13.703px] font-semibold leading-none capitalize tracking-[-0.4111px] whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-80 bg-black text-cream">Work
                            With Us</a><a className="flex items-center justify-center rounded-full p-[11.745px] text-[13.703px] font-semibold leading-none capitalize tracking-[-0.4111px] whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-80 bg-black/20 text-black" href="/careers">Explore Careers</a></div><button type="button" aria-label="Open menu" className="inline-flex h-7 w-7 items-center justify-center text-black lg:hidden" aria-haspopup="dialog" aria-expanded="false" data-state="closed"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" className="h-7 w-7">
                            <path d="M3 6h14M3 10h14M3 14h14" strokeWidth="1.5" strokeLinecap="round"></path>
                        </svg></button>
                </header>
            </div>
        </div>
        <main className="flex-1">
            <div className="mt-[132.51px] max-md:mt-[88px] max-sm:mt-[72px]">
                <section className="flex flex-col gap-[272px] px-[30px] max-xl:gap-[160px] max-md:gap-[80px] max-sm:px-5">
                    <h1 className="max-w-[1205px] text-display text-black max-xl:text-[60px] max-md:text-[40px]">What you see is what you paint. The first WYSIWYP software that turns your photo into a painting — made by you.</h1>
                    <div className="flex flex-col gap-[30px]">
                        <div className="flex w-[738px] items-center justify-between text-[22px] font-semibold leading-none text-black max-xl:w-full max-md:text-[20px] max-sm:flex-col max-sm:items-start max-sm:gap-4 max-sm:text-[18px]">
                            <p className="w-[490px] tracking-[-0.44px] max-md:w-[440px] max-md:tracking-[-0.4px] max-sm:w-full max-sm:tracking-[-0.36px]">
                                From pixel to pigment — manage your entire circular creative workflow.</p>
                        </div>
                        <div className="h-px w-full bg-black"></div>
                    </div>
                </section>
                <section className="mt-[43px] grid grid-cols-4 items-start gap-5 px-[30px] max-xl:grid-cols-2 max-md:grid-cols-1 max-sm:px-5">
                    <div className="relative aspect-[400/440] w-full min-w-0 overflow-hidden [container-type:inline-size]"><img alt="" aria-hidden="true" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/dark-bg.1wq0vbqyhh7zj.png" /><img alt="SoFi world elite mastercard" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/inner1.0xroptd_g97u9.png" />
                        <p className="absolute left-[2cqw] top-[2.75cqw] font-numeral font-bold text-white text-[16cqw] leading-none tracking-[-0.64cqw]">
                            99%</p>
                        <p className="absolute bottom-[2cqw] left-[2cqw] w-[68.5cqw] font-sans font-semibold text-white text-[5cqw] leading-[1.1] tracking-[-0.15cqw]">
                            Quality for auto-decisioning fraud</p>
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden"></div>
                    </div>
                    <div className="relative aspect-[400/440] w-full min-w-0 overflow-hidden [container-type:inline-size]"><img alt="" aria-hidden="true" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/dark-bg.1wq0vbqyhh7zj.png" /><img alt="Earth surrounded by a data grid" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/inner2.1995wchr2e8oj.png" />
                        <p className="absolute left-[2cqw] top-[2.75cqw] font-numeral font-bold text-white text-[16cqw] leading-none tracking-[-0.64cqw]">
                            100%</p>
                        <p className="absolute bottom-[2cqw] left-[2cqw] w-[68.5cqw] font-sans font-semibold text-white text-[5cqw] leading-[1.1] tracking-[-0.15cqw]">
                            Process adherence for KYC at a top bank</p>
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden"></div>
                    </div>
                    <div className="relative aspect-[400/440] w-full min-w-0 overflow-hidden [container-type:inline-size]"><img alt="" aria-hidden="true" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/dark-bg.1wq0vbqyhh7zj.png" /><img alt="AIG logo" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/inner3.2k0eujwx99d4t.png" />
                        <p className="absolute left-[2cqw] top-[2.75cqw] font-numeral font-bold text-white text-[16cqw] leading-none tracking-[-0.64cqw]">
                            99%+</p>
                        <p className="absolute bottom-[2cqw] left-[2cqw] w-[68.5cqw] font-sans font-semibold text-white text-[5cqw] leading-[1.1] tracking-[-0.15cqw]">
                            Quality on multi-hour processes</p>
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden"></div>
                    </div>
                    <div className="relative aspect-[400/440] w-full min-w-0 overflow-hidden [container-type:inline-size]"><img alt="" aria-hidden="true" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/dark-bg.1wq0vbqyhh7zj.png" /><img alt="Curved building architecture" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/inner-chime.2oaa--quqfy7r.png" /><img alt="Chime" draggable="false" loading="lazy" width="234" height="68" decoding="async" data-nimg="1" className="absolute left-1/2 top-1/2 w-[58.5cqw] -translate-x-1/2 -translate-y-1/2" style={{"color": "transparent"}} src="/media/chime-logo.0u5jajqlkfs6m.svg" />
                        <p className="absolute left-[2cqw] top-[2.75cqw] font-numeral font-bold text-white text-[16cqw] leading-none tracking-[-0.64cqw]">
                            500,000</p>
                        <p className="absolute bottom-[2cqw] left-[2cqw] w-[68.5cqw] font-sans font-semibold text-white text-[5cqw] leading-[1.1] tracking-[-0.15cqw]">
                            Disputes handled through supapaint-supported workflows</p>
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden"></div>
                    </div>
                </section>
                <section className="mt-[242px] flex flex-col items-center gap-20 px-[30px] max-xl:mt-[160px] max-md:mt-[96px] max-md:gap-12 max-sm:px-5">
                    <div className="flex flex-col items-center gap-[50px] text-center font-semibold leading-none text-black max-md:gap-8">
                        <h2 className="text-[56px] tracking-[-0.04em] max-xl:text-[44px] max-md:text-[32px]">supapaint is a
                            learning machine.</h2>
                        <p className="w-[580px] text-[36px] tracking-[-0.04em] max-xl:w-full max-xl:max-w-[580px] max-xl:text-[30px] max-md:text-[24px]" aria-label="An AI system that learns like AI, but runs with the precision of code."><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>An</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>AI</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>system</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>that</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>learns</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>like</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>AI,</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>but</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>runs</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>with</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>the</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>precision</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>of</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>code.</span></p>
                    </div>
                    <div className="relative flex h-[928px] w-full max-w-[1660px] items-center justify-center overflow-hidden border-[0.9px] border-[rgba(33,34,26,0.11)] max-xl:h-auto max-xl:px-12 max-xl:py-24 max-md:px-6 max-md:py-16 max-sm:px-5 max-sm:py-12">
                        <img alt="" draggable="false" decoding="async" data-nimg="fill" className="-z-10 object-cover" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/background.0-hs7l-3m4_i6.png" />
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden"></div>
                    </div>
                </section>
                <section className="mt-[160px] flex flex-col items-center gap-[100px] px-[30px] max-md:mt-[96px] max-md:gap-12 max-sm:px-5">
                    <div className="flex w-[680px] flex-col items-center gap-5 max-xl:w-full max-xl:max-w-[680px]">
                        <div className="flex items-center gap-[7px]"><span className="size-[10px] rounded-[14.5px] bg-black"></span>
                            <p className="text-body font-bold uppercase tracking-[-0.56px] text-black">Features</p>
                        </div>
                        <h2 className="text-center text-[36px] font-semibold leading-none tracking-[-0.04em] text-black max-md:text-[28px]" aria-label="Upload procedures and training materials. Learn from expert feedback. Recover when systems change.">
                            <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>Upload</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>procedures</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>and</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>training</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>materials.</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>Learn</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>from</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>expert</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>feedback.</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>Recover</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>when</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>systems</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>change.</span></h2>
                    </div>
                    <div className="grid w-full max-w-[1660px] grid-cols-3 gap-[10px] max-lg:grid-cols-1">
                        <div className="relative flex w-full min-w-0 flex-col justify-between gap-10 overflow-hidden border-[0.9px] border-[rgba(33,34,26,0.11)] bg-black p-[9px] max-lg:gap-12 max-lg:py-12 min-[1720px]:aspect-[546.67/576] min-[1720px]:gap-0">
                            <img alt="" aria-hidden="true" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover object-bottom" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/card-bg.1wq0vbqyhh7zj.png" /><span className="absolute right-[-1.23px] top-[-0.9px] z-10 size-5 bg-[#221fc3]"></span>
                            <div className="relative z-10 flex items-start justify-between gap-4">
                                <h3 className="w-80 max-w-[80%] text-[28px] font-semibold leading-none tracking-[-0.04em] text-wordmark">
                                    Upload procedures and training materials.</h3><span className="-mr-[5px] mt-[27px] text-[28px] font-semibold leading-none tracking-[-0.04em] text-wordmark">/1</span>
                            </div>
                            <div aria-hidden="true" className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden px-6 py-6 min-[1720px]:py-10">
                                <div className="flex max-w-[560px] flex-col items-center w-full [zoom:0.7] lg:[zoom:0.55] xl:[zoom:0.65] min-[1720px]:[zoom:0.75]">
                                    <div className="relative flex min-h-[280px] w-full flex-col justify-between gap-6 rounded-[28px] border border-[#1F1500]/10 bg-[#FDFDFC] p-5 shadow-[0_8px_40px_rgba(0,0,0,0.05),0_12px_32px_-16px_rgba(0,0,51,0.06)]">
                                        <div className="flex flex-wrap gap-3">
                                            <div className="relative flex w-[calc(50%-6px)] items-center gap-2.5 rounded-xl border border-black/15 bg-white py-2.5 pl-3 pr-7 max-sm:w-full" style={{"opacity": "0", "transform": "translateY(12px) scale(0.85)"}}><svg width="30" height="36" viewBox="0 0 30 36" fill="none" className="h-auto w-6 shrink-0 max-sm:w-5">
                                                    <path d="M2 2h17l9 9v23H2V2Z" fill="white" stroke="#FC1313" strokeWidth="2.2"></path>
                                                    <path d="M19 2v9h9" stroke="#FC1313" strokeWidth="2.2" fill="none">
                                                    </path>
                                                    <path d="M9.2 26.8c1.8-1 4.3-5.6 5-8.4.4-1.7.3-3-.5-3-.9 0-1 1.6-.6 3 .8 2.8 3.3 6.3 5.6 7.5 1.4.7 2.6.5 2.6-.4 0-1-1.6-1.3-3.4-1-2.8.3-6.2 1.5-8.7 2.3Z" stroke="#FC1313" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"></path>
                                                </svg>
                                                <div className="flex min-w-0 flex-col gap-0.5"><span className="truncate text-[13px] font-medium leading-tight text-black">Dispute
                                                        Procedures.pdf</span><span className="text-[12px] leading-tight text-black/40">PDF File</span>
                                                </div><span className="absolute right-2 top-2 flex size-4 items-center justify-center rounded-full bg-black"><svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                                        <path d="M1 1l6 6M7 1L1 7" stroke="white" strokeWidth="1.4" strokeLinecap="round"></path>
                                                    </svg></span>
                                            </div>
                                            <div className="relative flex w-[calc(50%-6px)] items-center gap-2.5 rounded-xl border border-black/15 bg-white py-2.5 pl-3 pr-7 max-sm:w-full" style={{"opacity": "0", "transform": "translateY(12px) scale(0.85)"}}><svg width="30" height="36" viewBox="0 0 30 36" fill="none" className="h-auto w-6 shrink-0 max-sm:w-5">
                                                    <path d="M2 2h17l9 9v23H2V2Z" fill="white" stroke="#FC1313" strokeWidth="2.2"></path>
                                                    <path d="M19 2v9h9" stroke="#FC1313" strokeWidth="2.2" fill="none">
                                                    </path>
                                                    <path d="M9.2 26.8c1.8-1 4.3-5.6 5-8.4.4-1.7.3-3-.5-3-.9 0-1 1.6-.6 3 .8 2.8 3.3 6.3 5.6 7.5 1.4.7 2.6.5 2.6-.4 0-1-1.6-1.3-3.4-1-2.8.3-6.2 1.5-8.7 2.3Z" stroke="#FC1313" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"></path>
                                                </svg>
                                                <div className="flex min-w-0 flex-col gap-0.5"><span className="truncate text-[13px] font-medium leading-tight text-black">Disputes_SOP.pdf</span><span className="text-[12px] leading-tight text-black/40">PDF File</span>
                                                </div><span className="absolute right-2 top-2 flex size-4 items-center justify-center rounded-full bg-black"><svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                                        <path d="M1 1l6 6M7 1L1 7" stroke="white" strokeWidth="1.4" strokeLinecap="round"></path>
                                                    </svg></span>
                                            </div>
                                            <div className="relative flex w-[calc(50%-6px)] items-center gap-2.5 rounded-xl border border-black/15 bg-white py-2.5 pl-3 pr-7 max-sm:w-full" style={{"opacity": "0", "transform": "translateY(12px) scale(0.85)"}}><svg width="30" height="36" viewBox="0 0 30 36" fill="none" className="h-auto w-6 shrink-0 max-sm:w-5">
                                                    <path d="M2 2h17l9 9v23H2V2Z" fill="white" stroke="#3279FC" strokeWidth="2.2"></path>
                                                    <path d="M19 2v9h9" stroke="#3279FC" strokeWidth="2.2" fill="none">
                                                    </path>
                                                    <path d="M12 18.5l8.5 5.25L12 29V18.5Z" fill="#3279FC"></path>
                                                </svg>
                                                <div className="flex min-w-0 flex-col gap-0.5"><span className="truncate text-[13px] font-medium leading-tight text-black">Training
                                                        Session.mp4</span><span className="text-[12px] leading-tight text-black/40">Video
                                                        File</span></div><span className="absolute right-2 top-2 flex size-4 items-center justify-center rounded-full bg-black"><svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                                        <path d="M1 1l6 6M7 1L1 7" stroke="white" strokeWidth="1.4" strokeLinecap="round"></path>
                                                    </svg></span>
                                            </div>
                                            <div className="relative flex w-[calc(50%-6px)] items-center gap-2.5 rounded-xl border border-black/15 bg-white py-2.5 pl-3 pr-7 max-sm:w-full" style={{"opacity": "0", "transform": "translateY(12px) scale(0.85)"}}><svg width="30" height="36" viewBox="0 0 30 36" fill="none" className="h-auto w-6 shrink-0 max-sm:w-5">
                                                    <path d="M2 2h17l9 9v23H2V2Z" fill="white" stroke="#16A34A" strokeWidth="2.2"></path>
                                                    <path d="M19 2v9h9" stroke="#16A34A" strokeWidth="2.2" fill="none">
                                                    </path>
                                                    <circle cx="10.5" cy="19" r="2" fill="#16A34A"></circle>
                                                    <path d="M6 29.5l6-7 4 4.5 3-3.5 5 6H6Z" fill="#16A34A"></path>
                                                </svg>
                                                <div className="flex min-w-0 flex-col gap-0.5"><span className="truncate text-[13px] font-medium leading-tight text-black">Workflow
                                                        Screenshots.png</span><span className="text-[12px] leading-tight text-black/40">Screenshot</span>
                                                </div><span className="absolute right-2 top-2 flex size-4 items-center justify-center rounded-full bg-black"><svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                                                        <path d="M1 1l6 6M7 1L1 7" stroke="white" strokeWidth="1.4" strokeLinecap="round"></path>
                                                    </svg></span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between"><svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                                <path d="M12 4v16M4 12h16" stroke="black" strokeOpacity="0.75" strokeWidth="1.5" strokeLinecap="round"></path>
                                            </svg>
                                            <div className="flex items-center gap-4"><span className="flex items-center gap-1.5 text-[15px] text-black/70">GPT 5.5
                                                    Medium<svg width="12" height="18" viewBox="0 0 12 18" fill="none">
                                                        <path d="M2 6.5 6 2.5l4 4M2 11.5l4 4 4-4" stroke="black" strokeOpacity="0.65" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                                    </svg></span><span className="flex size-11 items-center justify-center rounded-full bg-black max-sm:size-9"><svg width="18" height="18" viewBox="0 0 20 20" fill="none">
                                                        <path d="M10 16V4M10 4l-5.5 5.5M10 4l5.5 5.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                                                    </svg></span></div>
                                        </div>
                                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                            <div className="flex flex-col items-center gap-3" style={{"opacity": "0", "transform": "translateY(190px)"}}><svg width="76" height="62" viewBox="0 0 76 62" fill="none" className="h-auto w-16">
                                                    <path d="M6 9a5 5 0 0 1 5-5h17l6 6h31a5 5 0 0 1 5 5v37a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V9Z" fill="#3E97F4"></path>
                                                    <path d="M3 19a5 5 0 0 1 5-5h60a5 5 0 0 1 5 5v33a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V19Z" fill="#74BCFF"></path>
                                                    <rect x="22" y="23" width="32" height="25" rx="3" fill="#2E86E8">
                                                    </rect>
                                                    <rect x="26.5" y="31" width="23" height="9" rx="1" fill="#A9D6FF">
                                                    </rect>
                                                    <rect x="26" y="25.5" width="3.5" height="3" rx="0.75" fill="white">
                                                    </rect>
                                                    <rect x="32.5" y="25.5" width="3.5" height="3" rx="0.75" fill="white"></rect>
                                                    <rect x="39" y="25.5" width="3.5" height="3" rx="0.75" fill="white">
                                                    </rect>
                                                    <rect x="45.5" y="25.5" width="3.5" height="3" rx="0.75" fill="white"></rect>
                                                    <rect x="26" y="42.5" width="3.5" height="3" rx="0.75" fill="white">
                                                    </rect>
                                                    <rect x="32.5" y="42.5" width="3.5" height="3" rx="0.75" fill="white"></rect>
                                                    <rect x="39" y="42.5" width="3.5" height="3" rx="0.75" fill="white">
                                                    </rect>
                                                    <rect x="45.5" y="42.5" width="3.5" height="3" rx="0.75" fill="white"></rect>
                                                </svg><span className="rounded-full bg-[#3279FC] px-4 py-2 text-[15px] font-medium text-white">SOPs
                                                    &amp; Recordings</span></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p className="relative z-10 w-[360px] max-w-full text-[18px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
                                supapaint reviews videos, operating procedures, and historical examples to create the first
                                draft.</p>
                            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                            </div>
                        </div>
                        <div className="relative flex w-full min-w-0 flex-col justify-between gap-10 overflow-hidden border-[0.9px] border-[rgba(33,34,26,0.11)] bg-black p-[9px] max-lg:gap-12 max-lg:py-12 min-[1720px]:aspect-[546.67/576] min-[1720px]:gap-0">
                            <img alt="" aria-hidden="true" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover object-bottom" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/card-bg.1wq0vbqyhh7zj.png" /><span className="absolute right-[-1.23px] top-[-0.9px] z-10 size-5 bg-[#221fc3]"></span>
                            <div className="relative z-10 flex items-start justify-between gap-4">
                                <h3 className="w-80 max-w-[80%] text-[28px] font-semibold leading-none tracking-[-0.04em] text-wordmark">
                                    Learn from expert feedback.</h3><span className="-mr-[5px] mt-[27px] text-[28px] font-semibold leading-none tracking-[-0.04em] text-wordmark">/2</span>
                            </div>
                            <div aria-hidden="true" className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden px-6 py-6 min-[1720px]:py-10">
                                <div className="flex max-w-[560px] flex-col w-full [zoom:0.7] lg:[zoom:0.55] xl:[zoom:0.65] min-[1720px]:[zoom:0.75]">
                                    <div className="flex w-[92%] flex-col gap-3.5 rounded-2xl border border-[#1F1500]/10 bg-[#FDFDFC] p-5 pb-7 shadow-[0_8px_40px_rgba(0,0,0,0.05),0_12px_32px_-16px_rgba(0,0,51,0.06)]" style={{"opacity": "0", "transform": "translateY(16px)"}}>
                                        <h4 className="text-[14px] font-semibold tracking-[-0.01em] text-black">1. Card
                                            Freeze / Unfreeze Check</h4>
                                        <p className="flex items-start gap-2 text-[13px] leading-relaxed text-black/80">
                                            <span className="mt-0.5 shrink-0"><svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                    <circle cx="8" cy="8" r="8" fill="#16A34A" fillOpacity="0.12">
                                                    </circle>
                                                    <path d="M4.5 8.2 7 10.7l4.5-5" stroke="#16A34A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"></path>
                                                </svg></span><span><span className="font-semibold text-black">Investigation
                                                    result:</span> Found no unusual card freeze / unfreeze
                                                events.</span></p>
                                        <p className="text-[13px] leading-relaxed text-black/60">Evidence: There were no
                                            card freeze and unfreeze events within 8 hours of the disputed transactions.
                                            This is not sufficient evidence to indicate the member had control over
                                            their account.</p>
                                        <div className="overflow-hidden rounded-xl border border-black/10">
                                            <div className="grid grid-cols-[1fr_2fr_1fr] items-center gap-4 border-b border-black/10 bg-black/3 px-4 py-2.5">
                                                <span className="h-2 w-10 rounded-full bg-black/15"></span><span className="h-2 w-16 rounded-full bg-black/15"></span><span className="h-2 w-12 justify-self-end rounded-full bg-black/15"></span>
                                            </div>
                                            <div className="grid grid-cols-[1fr_2fr_1fr] items-center gap-4 border-b border-black/6 px-4 py-3 last:border-b-0">
                                                <span className="h-2 rounded-full bg-black/10 w-14"></span><span className="h-2 rounded-full bg-black/10 w-32"></span><span className="h-2 justify-self-end rounded-full bg-black/10 w-10"></span>
                                            </div>
                                            <div className="grid grid-cols-[1fr_2fr_1fr] items-center gap-4 border-b border-black/6 px-4 py-3 last:border-b-0">
                                                <span className="h-2 rounded-full bg-black/10 w-12"></span><span className="h-2 rounded-full bg-black/10 w-24"></span><span className="h-2 justify-self-end rounded-full bg-black/10 w-12"></span>
                                            </div>
                                            <div className="grid grid-cols-[1fr_2fr_1fr] items-center gap-4 border-b border-black/6 px-4 py-3 last:border-b-0">
                                                <span className="h-2 rounded-full bg-black/10 w-14"></span><span className="h-2 rounded-full bg-black/10 w-28"></span><span className="h-2 justify-self-end rounded-full bg-black/10 w-9"></span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="z-10 mt-[-44px] flex w-[64%] flex-col self-end rounded-2xl border border-[#1F1500]/10 bg-white p-5 shadow-[0_8px_40px_rgba(0,0,0,0.1),0_12px_32px_-16px_rgba(0,0,51,0.1)] max-sm:w-[88%]" style={{"opacity": "0", "transform": "translateY(14px) scale(0.92)"}}>
                                        <div className="relative text-[13px] leading-relaxed text-black"><span className="invisible">Our SOP only checks 8 hours, but these transactions
                                                span 12 — widening to 16 hours could catch more first-party fraud
                                                patterns and improve decision quality.   Can you update?</span>
                                            <div className="absolute inset-0">
                                                <div className="Typewriter" data-testid="typewriter-wrapper"></div>
                                            </div>
                                        </div><span className="self-end rounded-full bg-black px-4 py-2 text-[13px] font-medium text-white">Submit
                                            feedback</span>
                                    </div>
                                </div>
                            </div>
                            <p className="relative z-10 w-[360px] max-w-full text-[18px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
                                The system improves based on the feedback of your most talented operators until it
                                reaches production quality.</p>
                            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                            </div>
                        </div>
                        <div className="relative flex w-full min-w-0 flex-col justify-between gap-10 overflow-hidden border-[0.9px] border-[rgba(33,34,26,0.11)] bg-black p-[9px] max-lg:gap-12 max-lg:py-12 min-[1720px]:aspect-[546.67/576] min-[1720px]:gap-0">
                            <img alt="" aria-hidden="true" draggable="false" loading="lazy" decoding="async" data-nimg="fill" className="object-cover object-bottom" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0", "color": "transparent"}} src="/media/card-bg.1wq0vbqyhh7zj.png" /><span className="absolute right-[-1.23px] top-[-0.9px] z-10 size-5 bg-[#221fc3]"></span>
                            <div className="relative z-10 flex items-start justify-between gap-4">
                                <h3 className="w-80 max-w-[80%] text-[28px] font-semibold leading-none tracking-[-0.04em] text-wordmark">
                                    Recover when systems change.</h3><span className="-mr-[5px] mt-[27px] text-[28px] font-semibold leading-none tracking-[-0.04em] text-wordmark">/3</span>
                            </div>
                            <div aria-hidden="true" className="relative z-10 flex min-h-0 flex-1 items-center justify-center overflow-hidden px-6 py-6 min-[1720px]:py-10">
                                <div className="relative flex max-w-[560px] flex-col w-full [zoom:0.7] lg:[zoom:0.55] xl:[zoom:0.65] min-[1720px]:[zoom:0.75]">
                                    <div className="flex w-full flex-col overflow-hidden rounded-2xl border border-[#1F1500]/10 bg-[#FDFDFC] shadow-[0_8px_40px_rgba(0,0,0,0.05),0_12px_32px_-16px_rgba(0,0,51,0.06)]" style={{"opacity": "0", "transform": "translateY(16px)"}}>
                                        <div className="flex items-center border-b border-black/6 bg-black/3 px-4 py-2.5">
                                            <span className="flex gap-1.5"><span className="size-2 rounded-full bg-black/10"></span><span className="size-2 rounded-full bg-black/10"></span><span className="size-2 rounded-full bg-black/10"></span></span><span className="mx-auto rounded-full bg-black/5 px-4 py-1 text-[11px] text-black/35">ellisonbank.internal/disputes</span><span className="w-[34px]" aria-hidden="true"></span></div>
                                        <div className="flex items-center justify-between border-b border-black/6 px-5 py-3">
                                            <span className="text-[12px] font-semibold text-black/45">Dispute Case
                                                Management</span><span className="h-2 rounded-full w-16 bg-black/6"></span>
                                        </div>
                                        <div className="flex items-center gap-5 border-b border-black/6 px-5 pt-3 text-[11px]">
                                            <span className="border-b-2 border-black/40 pb-2 font-medium text-black/55">Overview</span><span className="grid w-[84px] pb-2 text-center"><span className="self-center [grid-area:1/1] text-black/35" style={{"opacity": "1"}}>Documents</span><span className="animate-pulse self-stretch rounded-full border border-dashed border-black/30 [grid-area:1/1]" style={{"opacity": "0"}}></span><span className="self-center rounded-full bg-amber-400/20 px-2 py-0.5 text-amber-700 [grid-area:1/1]" style={{"opacity": "0", "transform": "scale(0.9)"}}>Attachments</span></span>
                                        </div>
                                        <div className="grid grid-cols-[1fr_1.8fr] gap-4 p-5">
                                            <div className="flex flex-col gap-3 rounded-xl border border-black/10 p-3.5">
                                                <span className="h-2 rounded-full w-16 bg-black/15"></span><span className="h-2 rounded-full bg-black/10 w-20"></span><span className="h-2 rounded-full bg-black/10 w-12"></span><span className="h-2 rounded-full bg-black/10 w-[72px]"></span><span className="h-2 rounded-full bg-black/10 w-14"></span></div>
                                            <div className="overflow-hidden rounded-xl border border-black/10">
                                                <div className="grid grid-cols-[1fr_1.6fr_1fr] items-center gap-3 border-b border-black/6 px-3.5 py-3 last:border-b-0">
                                                    <span className="h-2 rounded-full bg-black/10 w-12"></span><span className="h-2 rounded-full bg-black/10 w-20"></span><span className="h-2 rounded-full bg-black/10 justify-self-end w-10"></span>
                                                </div>
                                                <div className="grid grid-cols-[1fr_1.6fr_1fr] items-center gap-3 border-b border-black/6 px-3.5 py-3 last:border-b-0">
                                                    <span className="h-2 rounded-full bg-black/10 w-14"></span><span className="h-2 rounded-full bg-black/10 w-16"></span><span className="h-2 rounded-full bg-black/10 justify-self-end w-12"></span>
                                                </div>
                                                <div className="grid grid-cols-[1fr_1.6fr_1fr] items-center gap-3 border-b border-black/6 px-3.5 py-3 last:border-b-0">
                                                    <span className="h-2 rounded-full bg-black/10 w-12"></span><span className="h-2 rounded-full bg-black/10 w-24"></span><span className="h-2 rounded-full bg-black/10 justify-self-end w-9"></span>
                                                </div>
                                                <div className="grid grid-cols-[1fr_1.6fr_1fr] items-center gap-3 border-b border-black/6 px-3.5 py-3 last:border-b-0">
                                                    <span className="h-2 rounded-full bg-black/10 w-14"></span><span className="h-2 rounded-full bg-black/10 w-20"></span><span className="h-2 rounded-full bg-black/10 justify-self-end w-10"></span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                        <div className="flex w-[72%] flex-col gap-2 rounded-2xl border border-[#1F1500]/10 bg-white p-5 shadow-[0_8px_40px_rgba(0,0,0,0.1),0_12px_32px_-16px_rgba(0,0,51,0.1)]" style={{"opacity": "0", "transform": "translateY(14px) scale(0.92)"}}><span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-black/40"><span className="size-1.5 animate-pulse rounded-full bg-amber-500"></span>Recovering</span>
                                            <h4 className="text-[14px] font-semibold tracking-[-0.01em] text-black">Found
                                                the “Attachments” tab</h4>
                                            <p className="text-[13px] leading-relaxed text-black/60">The “Documents” tab was
                                                renamed to “Attachments”. The other contents on the page match —
                                                continuing.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p className="relative z-10 w-[360px] max-w-full text-[18px] font-semibold leading-[1.1] tracking-[-0.02em] text-white">
                                AI maintains the automations, self-healing as enterprise applications and data evolve.
                            </p>
                            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
                            </div>
                        </div>
                    </div>
                </section>
                <section aria-label="How companies use supapaint" className="mt-[157px] w-full bg-black text-white max-xl:mt-[120px] max-md:mt-[96px]">
                    <div className="relative h-[800px] w-full max-xl:h-auto max-xl:px-[30px] max-xl:py-16 max-sm:px-5">
                        <div className="absolute left-[15px] top-[10px] font-numeral text-[50px] font-bold leading-none tracking-[-1.5px] uppercase max-xl:static max-xl:text-[32px]">
                            1</div>
                        <p className="absolute left-[15px] top-[74px] w-[146px] text-[23px] font-semibold leading-[0.95] tracking-[-0.92px] max-xl:static max-xl:mt-2 max-xl:w-auto max-xl:text-[18px]" aria-label="How companies use supapaint"><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>How</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>companies</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>use</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>supapaint</span></p>
                        <div className="absolute right-[3px] top-[5px] max-xl:hidden"><img alt="" aria-hidden="true" draggable="false" loading="lazy" width="196" height="155" decoding="async" data-nimg="1" className="h-[155px] w-[196px] object-cover" style={{"color": "transparent"}} src="/media/accent.3dqia-oy37pkx.png" /></div>
                        <div className="absolute left-1/2 top-1/2 flex w-[800px] -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-10 max-xl:static max-xl:mt-10 max-xl:w-full max-xl:translate-x-0 max-xl:translate-y-0">
                            <div className="grid w-full">
                                <p aria-hidden="false" className="col-start-1 row-start-1 text-[32px] font-semibold leading-9 tracking-[-0.04em] transition-opacity duration-300 max-md:text-[24px] opacity-100">
                                    “Markie and the supapaint team have the potential to redefine how companies manage
                                    complex workflows. Using sophisticated technology and process reengineering, they
                                    have achieved 99%+ quality outcomes on multi-hour processes - delivering real
                                    enterprise value.”</p>
                                <p aria-hidden="true" className="col-start-1 row-start-1 text-[32px] font-semibold leading-9 tracking-[-0.04em] transition-opacity duration-300 max-md:text-[24px] pointer-events-none invisible opacity-0">
                                    “In just weeks, supapaint was able to execute many of our fraud processes end-to-end,
                                    all while improving quality metrics and the member experience, which is our top
                                    priority. With auto-decisioning, members get access restored right away, instead of
                                    days. As we&#x27;ve scaled across the business, we&#x27;ve seen consistent adherence
                                    to our high standards, even in our most complex processes.”</p>
                                <p aria-hidden="true" className="col-start-1 row-start-1 text-[32px] font-semibold leading-9 tracking-[-0.04em] transition-opacity duration-300 max-md:text-[24px] pointer-events-none invisible opacity-0">
                                    supapaint equips investigators with streamlined workflows and investigative support
                                    tools — while agents remain responsible for all dispute decisions. More than 500,000
                                    disputes have been handled using supapaint-supported workflows, contributing to faster
                                    and more consistent member experiences.”</p>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="grid size-[100px]"><img alt="Peter Zaffino" aria-hidden="false" draggable="false" loading="lazy" width="100" height="100" decoding="async" data-nimg="1" className="col-start-1 row-start-1 size-[100px] object-cover transition-opacity duration-300 opacity-100" style={{"color": "transparent"}} src="/media/avatar-aig.2fknrx0jq8uj5.png" /><img alt="Anthony Noto" aria-hidden="true" draggable="false" loading="lazy" width="100" height="100" decoding="async" data-nimg="1" className="col-start-1 row-start-1 size-[100px] object-cover transition-opacity duration-300 invisible opacity-0" style={{"color": "transparent"}} src="/media/avatar-sofi.0hs-5zfekdlmt.png" /><img alt="Janelle Sallenave" aria-hidden="true" draggable="false" loading="lazy" width="100" height="100" decoding="async" data-nimg="1" className="col-start-1 row-start-1 size-[100px] object-cover transition-opacity duration-300 invisible opacity-0" style={{"color": "transparent"}} src="/media/avatar-chime.1jj9umcbbepva.png" /></div>
                                <div className="flex flex-col gap-1"><span className="text-[20px] font-semibold leading-[1.1] tracking-[-0.6px]">Peter
                                        Zaffino</span><span className="text-[14px] font-semibold leading-none tracking-[-0.42px] opacity-50">Executive
                                        Chairman, AIG</span></div>
                            </div>
                            <div className="flex w-full items-center justify-between gap-4">
                                <div className="flex items-center gap-[10px]"><button type="button" aria-label="Previous story" className="flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-white/20"><svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true" className="text-white">
                                            <path d="M7 1L1 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                        </svg></button><button type="button" aria-label="Next story" className="flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-white/20"><svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true" className="text-white">
                                            <path d="M1 1L7 7L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                        </svg></button></div>
                                <div className="flex items-center gap-6 max-sm:gap-4"><button type="button" aria-label="Show AIG story" aria-current="true" className="cursor-pointer text-[20px] font-semibold leading-[16.8px] tracking-[-0.02em] transition-opacity duration-200 opacity-100">AIG</button><button type="button" aria-label="Show SOFI story" aria-current="false" className="cursor-pointer text-[20px] font-semibold leading-[16.8px] tracking-[-0.02em] transition-opacity duration-200 opacity-30 hover:opacity-60">SOFI</button><button type="button" aria-label="Show CHIME story" aria-current="false" className="cursor-pointer text-[20px] font-semibold leading-[16.8px] tracking-[-0.02em] transition-opacity duration-200 opacity-30 hover:opacity-60">CHIME</button>
                                </div>
                            </div>
                        </div>
                        <p className="absolute left-[10px] top-[721px] text-[80px] font-semibold leading-[1.1] tracking-[-2.4px] uppercase max-xl:static max-xl:mt-12 max-xl:text-[48px]">
                            AIG</p>
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden"></div>
                    </div>
                </section>
                <section className="mt-[157px] flex flex-col items-center gap-10 px-[30px] max-md:mt-[96px] max-sm:px-5">
                    <div className="relative w-[1060px] max-xl:w-full">
                        <h2 className="text-[41px] font-semibold leading-none tracking-[-0.04em] text-black [text-indent:110px] max-xl:text-[32px] max-lg:text-center max-lg:[text-indent:0px] max-md:text-[26px]" aria-label="Those who understand business and AI have become some of the most valuable people in the world.">
                            <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>Those</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>who</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>understand</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>business</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>and</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>AI</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>have</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>become</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>some</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>of</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>the</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>most</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>valuable</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>people</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>in</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>the</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>world.</span></h2>
                        <div className="absolute left-0 top-[14px] flex items-center gap-[7px] max-lg:static max-lg:left-auto max-lg:top-auto max-lg:mt-6 max-lg:justify-center">
                            <span className="size-[10px] rounded-[14.5px] bg-black"></span>
                            <p className="text-body font-bold uppercase tracking-[-0.56px] text-black">Careers</p>
                        </div>
                    </div>
                    <div className="relative flex w-[1060px] flex-col items-start gap-10 max-xl:w-full">
                        <div className="relative h-[560px] w-full overflow-clip max-md:h-[360px] max-sm:h-[240px]"><span className="absolute right-[-1px] top-[-1px] z-10 size-5 bg-[#221fc3]"></span><div className="group relative block w-full overflow-hidden h-full"><img src="/media/ria-poster.2r8p7elf95ij7.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/20"><span className="flex h-[64px] w-[64px] items-center justify-center rounded-full bg-white/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100"><span className="ml-[4px] h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-black"></span></span></span></div>
                        </div>
                        <div className="flex w-full flex-col items-start gap-5">
                            <div className="flex items-center gap-[7px]"><span className="size-[10px] rounded-[14.5px] bg-[#221fc3]"></span>
                                <p className="text-body font-bold uppercase tracking-[-0.56px] text-black">Roles</p>
                            </div>
                            <div className="flex w-full flex-col gap-3 text-black"><a target="_blank" rel="noreferrer" className="group flex w-full items-center justify-between gap-6 opacity-30 transition-opacity duration-300 ease-out hover:opacity-100 max-sm:flex-col max-sm:items-start max-sm:gap-2" href="https://jobs.ashbyhq.com/supapaint/46de18bd-4822-422d-b210-a3c9a25e0d26"><span className="flex flex-col"><span className="text-[28px] font-semibold leading-none tracking-[-0.04em] max-xl:text-[24px] max-md:text-[20px]">Compliance
                                            Operations</span><span className="grid grid-rows-[0fr] overflow-hidden opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100"><span className="min-h-0 overflow-hidden text-[14px] font-medium leading-[1.15] tracking-[-0.02em] text-black/60 max-md:text-[13px]"><span className="block pt-2 pb-[2px]">For operators who want to build trust
                                                    infrastructure that scales the company and
                                                    product</span></span></span></span><span className="shrink-0 text-[14px] font-semibold uppercase leading-none tracking-[-0.28px]">San
                                        Francisco &amp; New York</span></a><a target="_blank" rel="noreferrer" className="group flex w-full items-center justify-between gap-6 opacity-30 transition-opacity duration-300 ease-out hover:opacity-100 max-sm:flex-col max-sm:items-start max-sm:gap-2" href="https://jobs.ashbyhq.com/supapaint/ca54fd9a-55eb-45ae-ba48-f666747a24e8"><span className="flex flex-col"><span className="text-[28px] font-semibold leading-none tracking-[-0.04em] max-xl:text-[24px] max-md:text-[20px]">Forward
                                            Deployed Engineer</span><span className="grid grid-rows-[0fr] overflow-hidden opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100"><span className="min-h-0 overflow-hidden text-[14px] font-medium leading-[1.15] tracking-[-0.02em] text-black/60 max-md:text-[13px]"><span className="block pt-2 pb-[2px]">For engineers who want to own the
                                                    problem and the customer end-to-end, not just the
                                                    code</span></span></span></span><span className="shrink-0 text-[14px] font-semibold uppercase leading-none tracking-[-0.28px]">San
                                        Francisco &amp; New York</span></a><a target="_blank" rel="noreferrer" className="group flex w-full items-center justify-between gap-6 opacity-30 transition-opacity duration-300 ease-out hover:opacity-100 max-sm:flex-col max-sm:items-start max-sm:gap-2" href="https://jobs.ashbyhq.com/supapaint/c1724ef7-8f2b-40f1-8db6-965104cf8815"><span className="flex flex-col"><span className="text-[28px] font-semibold leading-none tracking-[-0.04em] max-xl:text-[24px] max-md:text-[20px]">Forward
                                            Deployed Strategist</span><span className="grid grid-rows-[0fr] overflow-hidden opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100"><span className="min-h-0 overflow-hidden text-[14px] font-medium leading-[1.15] tracking-[-0.02em] text-black/60 max-md:text-[13px]"><span className="block pt-2 pb-[2px]">For operators who can coordinate global
                                                    transformations at the world’s largest
                                                    companies</span></span></span></span><span className="shrink-0 text-[14px] font-semibold uppercase leading-none tracking-[-0.28px]">San
                                        Francisco &amp; New York</span></a><a target="_blank" rel="noreferrer" className="group flex w-full items-center justify-between gap-6 opacity-30 transition-opacity duration-300 ease-out hover:opacity-100 max-sm:flex-col max-sm:items-start max-sm:gap-2" href="https://jobs.ashbyhq.com/supapaint/2b6d6720-3083-407f-aaab-31d613d54867"><span className="flex flex-col"><span className="text-[28px] font-semibold leading-none tracking-[-0.04em] max-xl:text-[24px] max-md:text-[20px]">Platform
                                            Engineer</span><span className="grid grid-rows-[0fr] overflow-hidden opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100"><span className="min-h-0 overflow-hidden text-[14px] font-medium leading-[1.15] tracking-[-0.02em] text-black/60 max-md:text-[13px]"><span className="block pt-2 pb-[2px]">For engineers who want to re-build the
                                                    underlying primitives of computing</span></span></span></span><span className="shrink-0 text-[14px] font-semibold uppercase leading-none tracking-[-0.28px]">San
                                        Francisco</span></a><a target="_blank" rel="noreferrer" className="group flex w-full items-center justify-between gap-6 opacity-30 transition-opacity duration-300 ease-out hover:opacity-100 max-sm:flex-col max-sm:items-start max-sm:gap-2" href="https://jobs.ashbyhq.com/supapaint/6be1e73a-fd76-49b2-af1b-11af1e639a80"><span className="flex flex-col"><span className="text-[28px] font-semibold leading-none tracking-[-0.04em] max-xl:text-[24px] max-md:text-[20px]">Founding
                                            Talent</span><span className="grid grid-rows-[0fr] overflow-hidden opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100"><span className="min-h-0 overflow-hidden text-[14px] font-medium leading-[1.15] tracking-[-0.02em] text-black/60 max-md:text-[13px]"><span className="block pt-2 pb-[2px]">For talent operators who want to build
                                                    the best hiring machine in the
                                                    world</span></span></span></span><span className="shrink-0 text-[14px] font-semibold uppercase leading-none tracking-[-0.28px]">San
                                        Francisco</span></a><a target="_blank" rel="noreferrer" className="group flex w-full items-center justify-between gap-6 opacity-30 transition-opacity duration-300 ease-out hover:opacity-100 max-sm:flex-col max-sm:items-start max-sm:gap-2" href="https://jobs.ashbyhq.com/supapaint/f0fca3ee-9a88-41b4-95b2-5fddd383d558"><span className="flex flex-col"><span className="text-[28px] font-semibold leading-none tracking-[-0.04em] max-xl:text-[24px] max-md:text-[20px]">Recruiting
                                            Coordinator</span><span className="grid grid-rows-[0fr] overflow-hidden opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100"><span className="min-h-0 overflow-hidden text-[14px] font-medium leading-[1.15] tracking-[-0.02em] text-black/60 max-md:text-[13px]"><span className="block pt-2 pb-[2px]">For the maniacally detail-oriented
                                                    coordinator who obsesses over candidate
                                                    experience</span></span></span></span><span className="shrink-0 text-[14px] font-semibold uppercase leading-none tracking-[-0.28px]">San
                                        Francisco &amp; New York</span></a><a target="_blank" rel="noreferrer" className="group flex w-full items-center justify-between gap-6 opacity-30 transition-opacity duration-300 ease-out hover:opacity-100 max-sm:flex-col max-sm:items-start max-sm:gap-2" href="https://jobs.ashbyhq.com/supapaint/548f42c7-858c-48e8-8ccc-52197ab8c775"><span className="flex flex-col"><span className="text-[28px] font-semibold leading-none tracking-[-0.04em] max-xl:text-[24px] max-md:text-[20px]">Enterprise
                                            GTM</span><span className="grid grid-rows-[0fr] overflow-hidden opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100"><span className="min-h-0 overflow-hidden text-[14px] font-medium leading-[1.15] tracking-[-0.02em] text-black/60 max-md:text-[13px]"><span className="block pt-2 pb-[2px]">For sellers who can win and guide the
                                                    Fortune 500 into their next transformative
                                                    era</span></span></span></span><span className="shrink-0 text-[14px] font-semibold uppercase leading-none tracking-[-0.28px]">San
                                        Francisco &amp; New York</span></a></div><a className="flex items-center justify-center rounded-[63px] bg-black p-3 text-[14px] font-semibold capitalize leading-none tracking-[-0.42px] text-cream transition-opacity duration-200 ease-out hover:opacity-80" href="/careers">Explore More Jobs</a>
                        </div>
                    </div>
                </section>
                <section className="mt-[180px] flex flex-col items-center px-[30px] max-md:mt-[96px] max-sm:px-5">
                    <div className="flex w-[1061px] flex-col gap-[105.996px] max-xl:w-full max-md:gap-16 max-sm:gap-12">
                        <div className="flex flex-col gap-6">
                            <div className="flex items-center gap-[7px]"><span className="size-[10px] rounded-[14.5px] bg-[#221fc3]"></span>
                                <p className="text-body font-bold uppercase tracking-[-0.56px] text-black">Security</p>
                            </div>
                            <div className="flex justify-between max-lg:flex-col max-lg:gap-8">
                                <h2 className="w-[446px] text-[40px] font-semibold leading-none tracking-[-0.04em] text-black max-lg:w-full max-xl:text-[32px] max-md:text-[26px]" aria-label="Enterprise-grade security and controls."><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>Enterprise-grade</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>security</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>and</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>controls.</span></h2>
                                <div className="flex w-[440px] flex-col gap-[19.2px] text-[16px] font-semibold leading-[1.2] tracking-[-0.32px] text-black max-lg:w-full">
                                    <p>Security architected for the world&#x27;s most regulated workflows.</p>
                                    <p>All your data stays in your environment: supapaint processes data in-transit with
                                        zero data retention, including for AI. Every action is captured in immutable
                                        audit logs in your system, governed by strict role-based access controls, and
                                        continuously monitored.</p>
                                    <p>SOC 2 Type II and PCI DSS certified, HIPAA and GDPR compliant.</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-[96.302px] max-xl:flex-wrap max-xl:justify-center max-xl:gap-x-16 max-xl:gap-y-12 max-md:gap-x-12 max-sm:gap-x-10 max-sm:gap-y-10">
                            <div className="flex flex-col items-center gap-[31px] max-sm:gap-5"><img alt="SOC2 certification" draggable="false" loading="lazy" width="88.658" height="88.658" decoding="async" data-nimg="1" className="object-contain" style={{"color": "transparent", "width": "88.658px", "height": "88.658px"}} src="/media/badge-soc2.35uv6e_0lrv2-.png" /><span className="text-[14.698px] font-semibold leading-[1.2] tracking-[-0.294px] text-black">SOC2</span>
                            </div>
                            <div className="flex flex-col items-center gap-[31px] max-sm:gap-5"><img alt="CCPA certification" draggable="false" loading="lazy" width="88.658" height="88.658" decoding="async" data-nimg="1" className="object-contain" style={{"color": "transparent", "width": "88.658px", "height": "88.658px"}} src="/media/badge-ccpa.2rh--gckzwm8r.png" /><span className="text-[14.698px] font-semibold leading-[1.2] tracking-[-0.294px] text-black">CCPA</span>
                            </div>
                            <div className="flex flex-col items-center gap-[31px] max-sm:gap-5"><img alt="ISO 27001 certification" draggable="false" loading="lazy" width="88.658" height="88.658" decoding="async" data-nimg="1" className="object-contain" style={{"color": "transparent", "width": "88.658px", "height": "88.658px"}} src="/media/badge-iso.3s7oji4wgh5_e.png" /><span className="text-[14.698px] font-semibold leading-[1.2] tracking-[-0.294px] text-black">ISO
                                    27001</span></div>
                            <div className="flex flex-col items-center gap-[31px] max-sm:gap-5"><img alt="GDPR certification" draggable="false" loading="lazy" width="88.658" height="88.658" decoding="async" data-nimg="1" className="object-contain" style={{"color": "transparent", "width": "88.658px", "height": "88.658px"}} src="/media/badge-gdpr.0ih08roxjk0e5.png" /><span className="text-[14.698px] font-semibold leading-[1.2] tracking-[-0.294px] text-black">GDPR</span>
                            </div>
                            <div className="flex flex-col items-center gap-[31px] max-sm:gap-5"><img alt="HIPAA certification" draggable="false" loading="lazy" width="96.467" height="85.336" decoding="async" data-nimg="1" className="object-contain" style={{"color": "transparent", "width": "96.467px", "height": "85.336px"}} src="/media/badge-hipaa.2j71wbqgfksha.png" /><span className="text-[14.698px] font-semibold leading-[1.2] tracking-[-0.294px] text-black">HIPAA</span>
                            </div>
                            <div className="flex flex-col items-center gap-[31px] max-sm:gap-5"><img alt="PCI certification" draggable="false" loading="lazy" width="127.391" height="84.027" decoding="async" data-nimg="1" className="object-contain" style={{"color": "transparent", "width": "127.391px", "height": "84.027px"}} src="/media/badge-pci.3c7aqw5i7x8_r.png" /><span className="text-[14.698px] font-semibold leading-[1.2] tracking-[-0.294px] text-black">PCI</span>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="mt-[270px] w-full bg-black text-white max-xl:mt-[120px] max-md:mt-[96px]">
                    <div className="relative h-[658px] w-full max-xl:h-auto max-xl:px-[30px] max-xl:py-16 max-sm:px-5">
                        <p className="absolute left-[15px] top-[15px] text-[16px] font-semibold leading-[1.1] tracking-[-0.48px] max-xl:static">
                            Backed by</p>
                        <div className="absolute left-[10px] top-[15px] w-[1010px] text-[100px] font-bold uppercase leading-[0.8] tracking-[-4px] max-xl:static max-xl:mt-4 max-xl:w-auto max-xl:text-[56px] max-md:text-[40px]">
                            <p className="text-right max-xl:text-left" aria-label="founders fund"><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>founders</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>fund</span></p>
                            <p className="" aria-label="Kleiner Perkins"><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>Kleiner</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>Perkins</span></p>
                        </div>
                        <div className="absolute left-1/2 top-1/2 size-[20px] -translate-x-1/2 -translate-y-1/2 bg-[#221fc3] max-xl:hidden">
                        </div>
                        <div className="absolute bottom-[10px] right-[10px] flex w-[487px] flex-col items-end max-xl:static max-xl:mt-12 max-xl:w-full max-xl:items-start">
                            <p className="mb-2 text-[16px] font-semibold leading-[1.1] tracking-[-0.48px]" aria-label="with participation from"><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>with</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>participation</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>from</span></p>
                            <div className="flex w-full flex-col items-end text-[52px] font-bold uppercase leading-none tracking-[-2.08px] max-xl:items-start max-md:text-[36px]">
                                <p className="" aria-label="open ai"><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>open</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>ai</span></p>
                                <p className="" aria-label="first harmonic"><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>first</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>harmonic</span></p>
                                <p className="" aria-label="genius ventures"><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>genius</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>ventures</span></p>
                            </div>
                        </div>
                        <p className="absolute bottom-[17px] left-[10px] w-[480px] text-[16px] font-semibold leading-[1.1] tracking-[-0.48px] max-xl:static max-xl:mt-4 max-xl:w-full max-xl:max-w-[480px]">
                            AI has the potential to be this incredible evolutionary force that can change everything
                            about how we work, how businesses run, and how we improve things at a rate we’ve never seen
                            before.</p>
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden"></div>
                    </div>
                </section>
                <section className="mt-[270px] mb-[212px] flex flex-col items-center gap-10 px-[30px] max-md:mt-[140px] max-md:mb-[140px] max-sm:mt-[96px] max-sm:mb-[96px] max-sm:px-5">
                    <h2 className="w-[620px] text-center text-[72px] font-semibold leading-none tracking-[-0.04em] text-black max-xl:w-full max-xl:max-w-[620px] max-xl:text-[56px] max-md:text-[38px]" aria-label="Turn your business into software."><span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>Turn</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>your</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>business</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>into</span> <span aria-hidden="true" style={{"opacity": "0", "color": "#221fc3"}}>software.</span></h2>
                    <div className="flex items-center gap-3 max-sm:flex-wrap max-sm:justify-center"><a href="mailto:hello@supapaint.com" className="flex items-center justify-center rounded-[63px] bg-black p-3 text-[14px] font-semibold capitalize leading-none tracking-[-0.42px] text-cream transition-opacity duration-200 ease-out hover:opacity-80">Work
                            With Us</a><a href="/careers" className="flex items-center justify-center rounded-[63px] bg-[#808080]/20 p-3 text-[14px] font-semibold capitalize leading-none tracking-[-0.42px] text-black transition-opacity duration-200 ease-out hover:opacity-80">Explore
                            Careers</a></div>
                </section>
            </div>
        </main>
    </div>
    <div className="fixed inset-x-0 bottom-0 z-0">
        <footer className="relative bg-black text-white px-6 py-16 max-sm:px-5 min-[1720px]:p-0 min-[1720px]:pb-[20.02px]">
            <div className="min-[1720px]:relative min-[1720px]:h-[529px]">
                <div className="grid grid-cols-2 gap-x-6 gap-y-6 max-sm:grid-cols-1 max-sm:gap-y-6 min-[1720px]:contents">
                    <div className="flex flex-col min-[1720px]:absolute min-[1720px]:top-[34px] min-[1720px]:left-8">
                        <p className="text-[22px] font-semibold leading-[1.1] tracking-[-0.03em] whitespace-nowrap">Company
                        </p>
                        <ul className="flex flex-col pt-2 leading-[19.33px] min-[1720px]:pt-[120px]">
                            <li><a className="text-lead leading-[19.33px] whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="/">Home</a></li>
                            <li><a className="text-lead leading-[19.33px] whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="/product">Product</a></li>
                        </ul>
                    </div>
                    <div className="flex flex-col min-[1720px]:absolute min-[1720px]:top-[34px] min-[1720px]:left-[262px]">
                        <p className="text-[22px] font-semibold leading-[1.1] tracking-[-0.03em] whitespace-nowrap">Work
                            with us</p>
                        <ul className="flex flex-col pt-2 leading-[19.33px] min-[1720px]:pt-[120px]">
                            <li><a className="text-lead leading-[19.33px] whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="/careers">Careers</a></li>
                        </ul>
                    </div>
                    <div className="flex flex-col min-[1720px]:absolute min-[1720px]:top-[34px] min-[1720px]:left-[500px]">
                        <p className="text-[22px] font-semibold leading-[1.1] tracking-[-0.03em] whitespace-nowrap">Social
                        </p>
                        <ul className="flex flex-col pt-2 leading-[19.33px] min-[1720px]:pt-[120px]">
                            <li><a className="text-lead leading-[19.33px] whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="https://x.com/supapainthq">X</a></li>
                            <li><a className="text-lead leading-[19.33px] whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="https://www.linkedin.com/company/supapainttechnologies/">LinkedIn</a></li>
                        </ul>
                    </div>
                    <div className="flex flex-col min-[1720px]:absolute min-[1720px]:top-[34px] min-[1720px]:left-[716.11px]">
                        <p className="text-[22px] font-semibold leading-[1.1] tracking-[-0.03em] whitespace-nowrap">Contact
                        </p>
                        <ul className="flex flex-col pt-2 leading-[19.33px] min-[1720px]:pt-[120px]">
                            <li><a className="text-lead leading-[19.33px] whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="mailto:hello@supapaint.com">hello@supapaint.com</a></li>
                        </ul>
                    </div>
                </div>
                <ul className="mt-12 flex flex-wrap items-start gap-x-5 gap-y-3 min-[1720px]:absolute min-[1720px]:right-8 min-[1720px]:top-[483px] min-[1720px]:mt-0 min-[1720px]:flex-nowrap">
                    <li><a className="text-body max-sm:whitespace-normal min-[1720px]:whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="/privacy">Privacy Policy</a></li>
                    <li><a className="text-body max-sm:whitespace-normal min-[1720px]:whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="/terms">Terms of Use</a></li>
                    <li><a className="text-body max-sm:whitespace-normal min-[1720px]:whitespace-nowrap transition-opacity duration-200 ease-out hover:opacity-60" href="/support">Support</a></li>
                </ul>
            </div>
            <div className="relative min-[1720px]:mx-8"><svg xmlns="http://www.w3.org/2000/svg" width="524" height="127" viewBox="0 0 524 127" fill="none" aria-hidden="true" className="mt-10 block aspect-524/127 h-auto w-full text-wordmark min-[1720px]:mt-0"><path d="M0.768 84.96L13.248 74.112C15.488 77.248 18.176 79.616 21.312 81.216C24.448 82.816 27.456 83.616 30.336 83.616C33.792 83.616 36.288 83.104 37.824 82.08C39.424 80.992 40.224 79.648 40.224 78.048C40.224 76.448 39.488 75.2 38.016 74.304C36.608 73.344 33.408 71.904 28.416 69.984L19.872 66.72C14.56 64.672 10.624 62.144 8.064 59.136C5.568 56.128 4.32 52.16 4.32 47.232C4.32 41.152 6.784 36.192 11.712 32.352C16.64 28.512 22.912 26.592 30.528 26.592C41.6 26.592 50.656 30.784 57.696 39.168L45.6 49.44C40.352 43.36 34.464 40.32 27.936 40.32C25.824 40.32 24.128 40.8 22.848 41.76C21.568 42.656 20.928 43.872 20.928 45.408C20.928 47.008 21.472 48.352 22.56 49.44C23.712 50.464 25.888 51.52 29.088 52.608L38.784 55.968C45.184 58.208 49.856 60.896 52.8 64.032C55.744 67.104 57.216 71.136 57.216 76.128C57.216 82.464 54.816 87.648 50.016 91.68C45.216 95.712 38.528 97.728 29.952 97.728C24.384 97.728 18.976 96.608 13.728 94.368C8.48 92.128 4.16 88.992 0.768 84.96ZM122.213 28.224V66.816C122.213 77.376 119.845 85.152 115.109 90.144C110.437 95.136 103.141 97.632 93.2205 97.632C83.1725 97.632 75.9725 95.104 71.6205 90.048C67.3325 84.992 65.1885 77.184 65.1885 66.624V28.224H81.3165V67.584C81.3165 73.408 82.3725 77.504 84.4845 79.872C86.5965 82.24 89.6045 83.424 93.5085 83.424C97.7325 83.424 100.869 82.24 102.917 79.872C105.029 77.504 106.085 73.376 106.085 67.488V28.224H122.213ZM132.97 28.224H162.154C171.946 28.224 178.954 30.176 183.178 34.08C187.21 37.856 189.226 43.392 189.226 50.688C189.226 57.792 186.954 63.424 182.41 67.584C178.122 71.616 171.53 73.632 162.634 73.632H149.098V96H132.97V28.224ZM149.098 41.664V60.192H159.466C164.65 60.192 168.202 59.328 170.122 57.6C171.658 56.128 172.426 53.952 172.426 51.072C172.426 47.808 171.434 45.408 169.45 43.872C167.466 42.4 164.234 41.664 159.754 41.664H149.098ZM249.93 96H232.554L228.138 82.56H204.138L199.626 96H182.25L207.498 28.224H225.738L249.93 96ZM207.402 70.464H224.682C220.65 58.368 217.834 49.504 216.234 43.872C215.018 47.84 212.074 56.704 207.402 70.464ZM255.314 28.224H284.498C294.29 28.224 301.298 30.176 305.522 34.08C309.554 37.856 311.57 43.392 311.57 50.688C311.57 57.792 309.298 63.424 304.754 67.584C300.466 71.616 293.874 73.632 284.978 73.632H271.442V96H255.314V28.224ZM271.442 41.664V60.192H281.81C286.994 60.192 290.546 59.328 292.466 57.6C294.002 56.128 294.77 53.952 294.77 51.072C294.77 47.808 293.778 45.408 291.794 43.872C289.81 42.4 286.578 41.664 282.098 41.664H271.442ZM372.274 96H354.898L350.482 82.56H326.482L321.97 96H304.594L329.842 28.224H348.082L372.274 96ZM329.746 70.464H347.026C342.994 58.368 340.178 49.504 338.578 43.872C337.362 47.84 334.418 56.704 329.746 70.464ZM394.361 28.224V96H377.657V28.224H394.361ZM405.126 28.224H422.502C436.07 51.904 444.102 66.4 446.598 71.712C446.15 65.888 445.926 51.392 445.926 28.224H462.054V96H444.678C433.414 76.48 425.478 62.208 420.87 53.184C421.126 59.392 421.254 73.664 421.254 96H405.126V28.224ZM503.918 96H487.214V41.664H469.262V28.224H521.966V41.664H503.918V96Z" fill="currentcolor" /></svg>
                <p className="mt-8 text-body z-10 min-[1720px]:absolute min-[1720px]:bottom-0 min-[1720px]:left-24 min-[1720px]:mt-0 min-[1720px]:whitespace-nowrap">
                    Copyright © 2026 LEVER AI, INC.</p>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden"></div>
        </footer>
    </div>
    <div aria-hidden="true" className="fixed inset-0 z-[104] animate-intro-outro flex items-center justify-center bg-black will-change-transform">
        <div className="relative h-[56px] w-[256px] max-sm:scale-[0.7]"><svg xmlns="http://www.w3.org/2000/svg" width="524" height="127" viewBox="0 0 524 127" fill="none" className="absolute inset-0 size-full text-white animate-intro-logo"><path d="M0.768 84.96L13.248 74.112C15.488 77.248 18.176 79.616 21.312 81.216C24.448 82.816 27.456 83.616 30.336 83.616C33.792 83.616 36.288 83.104 37.824 82.08C39.424 80.992 40.224 79.648 40.224 78.048C40.224 76.448 39.488 75.2 38.016 74.304C36.608 73.344 33.408 71.904 28.416 69.984L19.872 66.72C14.56 64.672 10.624 62.144 8.064 59.136C5.568 56.128 4.32 52.16 4.32 47.232C4.32 41.152 6.784 36.192 11.712 32.352C16.64 28.512 22.912 26.592 30.528 26.592C41.6 26.592 50.656 30.784 57.696 39.168L45.6 49.44C40.352 43.36 34.464 40.32 27.936 40.32C25.824 40.32 24.128 40.8 22.848 41.76C21.568 42.656 20.928 43.872 20.928 45.408C20.928 47.008 21.472 48.352 22.56 49.44C23.712 50.464 25.888 51.52 29.088 52.608L38.784 55.968C45.184 58.208 49.856 60.896 52.8 64.032C55.744 67.104 57.216 71.136 57.216 76.128C57.216 82.464 54.816 87.648 50.016 91.68C45.216 95.712 38.528 97.728 29.952 97.728C24.384 97.728 18.976 96.608 13.728 94.368C8.48 92.128 4.16 88.992 0.768 84.96ZM122.213 28.224V66.816C122.213 77.376 119.845 85.152 115.109 90.144C110.437 95.136 103.141 97.632 93.2205 97.632C83.1725 97.632 75.9725 95.104 71.6205 90.048C67.3325 84.992 65.1885 77.184 65.1885 66.624V28.224H81.3165V67.584C81.3165 73.408 82.3725 77.504 84.4845 79.872C86.5965 82.24 89.6045 83.424 93.5085 83.424C97.7325 83.424 100.869 82.24 102.917 79.872C105.029 77.504 106.085 73.376 106.085 67.488V28.224H122.213ZM132.97 28.224H162.154C171.946 28.224 178.954 30.176 183.178 34.08C187.21 37.856 189.226 43.392 189.226 50.688C189.226 57.792 186.954 63.424 182.41 67.584C178.122 71.616 171.53 73.632 162.634 73.632H149.098V96H132.97V28.224ZM149.098 41.664V60.192H159.466C164.65 60.192 168.202 59.328 170.122 57.6C171.658 56.128 172.426 53.952 172.426 51.072C172.426 47.808 171.434 45.408 169.45 43.872C167.466 42.4 164.234 41.664 159.754 41.664H149.098ZM249.93 96H232.554L228.138 82.56H204.138L199.626 96H182.25L207.498 28.224H225.738L249.93 96ZM207.402 70.464H224.682C220.65 58.368 217.834 49.504 216.234 43.872C215.018 47.84 212.074 56.704 207.402 70.464ZM255.314 28.224H284.498C294.29 28.224 301.298 30.176 305.522 34.08C309.554 37.856 311.57 43.392 311.57 50.688C311.57 57.792 309.298 63.424 304.754 67.584C300.466 71.616 293.874 73.632 284.978 73.632H271.442V96H255.314V28.224ZM271.442 41.664V60.192H281.81C286.994 60.192 290.546 59.328 292.466 57.6C294.002 56.128 294.77 53.952 294.77 51.072C294.77 47.808 293.778 45.408 291.794 43.872C289.81 42.4 286.578 41.664 282.098 41.664H271.442ZM372.274 96H354.898L350.482 82.56H326.482L321.97 96H304.594L329.842 28.224H348.082L372.274 96ZM329.746 70.464H347.026C342.994 58.368 340.178 49.504 338.578 43.872C337.362 47.84 334.418 56.704 329.746 70.464ZM394.361 28.224V96H377.657V28.224H394.361ZM405.126 28.224H422.502C436.07 51.904 444.102 66.4 446.598 71.712C446.15 65.888 445.926 51.392 445.926 28.224H462.054V96H444.678C433.414 76.48 425.478 62.208 420.87 53.184C421.126 59.392 421.254 73.664 421.254 96H405.126V28.224ZM503.918 96H487.214V41.664H469.262V28.224H521.966V41.664H503.918V96Z" fill="currentcolor" /></svg>
            <div className="absolute inset-y-0 left-0 w-[312px] overflow-hidden"><span className="animate-intro-bar absolute inset-y-0 left-0 w-[56px] bg-[#221fc3]"></span></div>
        </div>
    </div>
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    

    </>
  )
}
