import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import './App.css'

import coverPhoto from './assets/WhatsApp Image 2026-07-05 at 7.47.45 PM.jpeg'
import funnyPhoto1 from './assets/WhatsApp Image 2026-07-05 at 7.47.46 PM.jpeg'
import funnyPhoto2 from './assets/WhatsApp Image 2026-07-05 at 7.47.46 PM (1).jpeg'
import adventurePhoto1 from './assets/WhatsApp Image 2026-07-05 at 7.47.49 PM.jpeg'
import adventurePhoto2 from './assets/WhatsApp Image 2026-07-05 at 7.47.49 PM (1).jpeg'
import littleThingPhoto1 from './assets/WhatsApp Image 2026-07-05 at 7.47.50 PM.jpeg'
import littleThingPhoto2 from './assets/WhatsApp Image 2026-07-05 at 7.47.50 PM (1).jpeg'
import thankYouPhoto from './assets/WhatsApp Image 2026-07-05 at 7.47.51 PM.jpeg'
import collagePhoto1 from './assets/WhatsApp Image 2026-07-05 at 7.48.29 PM.jpeg'
import collagePhoto2 from './assets/WhatsApp Image 2026-07-05 at 7.48.43 PM.jpeg'
import hardTimesPhoto1 from './assets/WhatsApp Image 2026-07-05 at 7.49.39 PM.jpeg'
import hardTimesPhoto2 from './assets/WhatsApp Image 2026-07-05 at 7.49.45 PM.jpeg'
import roadsPhoto1 from './assets/WhatsApp Image 2026-07-05 at 7.50.01 PM.jpeg'
import roadsPhoto2 from './assets/WhatsApp Image 2026-07-05 at 8.45.57 PM.jpeg'
import videoOne from './assets/WhatsApp Video 2026-07-05 at 7.47.49 PM.mp4'
import videoTwo from './assets/WhatsApp Video 2026-07-05 at 7.47.50 PM.mp4'
import videoThree from './assets/WhatsApp Video 2026-07-05 at 7.47.51 PM.mp4'
import groupSelfie from './assets/groupSelfie.jpg'

type MediaItem = {
  label: string
  type: 'photo' | 'video' | 'audio' | 'gif'
  src: string
  caption: string
}

const MUSIC_SRC = '/maname.webm'

type JournalPage = {
  title: string
  message: string
  accent: string
  mood: 'light' | 'warm' | 'dark' | 'glow'
  layout: 'cover' | 'timeline' | 'collage' | 'letter' | 'promise' | 'roads' | 'video'
  notes?: string[]
  media: MediaItem[]
  optionalVideo?: string
  optionalVoice?: string
  date?: string
  location?: string
  handwritingStyle?: 'dancing' | 'caveat' | 'reenie'
  decorations?: ('pressed-flower' | 'coffee-stain' | 'paper-clip' | 'stamp' | 'doodle-stars' | 'doodle-heart' | 'sticker-travel' | 'leaf')[]
}

const pages: JournalPage[] = [
  {
    title: 'Chapter One',
    message: "Who knew seven would one day become each other's favorite memory?",
    accent: 'The first page of everything',
    mood: 'light',
    layout: 'cover',
    date: 'July 2024',
    location: 'Black Thunder',
    handwritingStyle: 'dancing',
    decorations: ['pressed-flower', 'stamp', 'doodle-stars'],
    media: [
      {
        label: 'First photo',
        type: 'photo',
        src: groupSelfie,
        caption: 'Enrum inimaiyaana thuvakkam ❤️ (A beautiful beginning that turned into home)',
      },
    ],
  },
  {
    title: 'Laughter Unlimited',
    message: 'Some memories are impossible to explain to anyone else because the laughter belonged only to us.',
    accent: 'Tiny notes, loud laughter',
    mood: 'warm',
    layout: 'collage',
    notes: ['remember this?', 'we were unstoppable', 'still laughing', 'unlimited comedies!'],
    date: 'August 2024',
    location: 'College Canteen',
    handwritingStyle: 'caveat',
    decorations: ['coffee-stain', 'paper-clip'],
    media: [
      {
        label: 'Funny photo one',
        type: 'photo',
        src: funnyPhoto1,
        caption: 'Sirichitte irupom (Never serious for a second)',
      },
      {
        label: 'Funny photo two',
        type: 'photo',
        src: funnyPhoto2,
        caption: 'Konjam overa thaan poitom! (Good timing and bad jokes)',
      },
    ],
  },
  {
    title: 'On the Roads',
    message: "To the one who stayed in all my happiest and sadest moments...remember that you will ALWAYS be my FAVOURITE PERSON ❤️. You are the 1st FRIEND💕 I made in our college. No matter what, I will always LOVE YOUUU😚😚😚 you will be MY ROSAAANIIII ♾️ 😘😘😘😘 The bond we have is special and will be special🫶I will miss you for sureee🥹🫂\n\n-with lotsssss of looveee💋 ur peeda keerthiiii🕺-",
    accent: 'Maps, miles, and little miracles',
    mood: 'light',
    layout: 'timeline',
    date: 'September 2024',
    location: 'Ooty Hills',
    handwritingStyle: 'reenie',
    decorations: ['sticker-travel', 'doodle-stars', 'leaf'],
    media: [
      {
        label: 'Adventure photo',
        type: 'photo',
        src: adventurePhoto1,
        caption: 'Namma suthina oorgal... (Frozen paper memories)',
      },
      {
        label: 'Adventure photo two',
        type: 'photo',
        src: adventurePhoto2,
        caption: 'Vazhi thavariya payanangal (Another road worth remembering)',
      },
    ],
  },
  {
    title: 'Adventure Reel',
    message: 'Namakulla pesina sandhoshamum, suthina idangalum endrume marakaadhu. Payanangal mudindhalum, ninaivugal endrum thodarum. Enrum anbudan!',
    accent: 'Moving clips',
    mood: 'light',
    layout: 'video',
    date: 'September 2024',
    location: 'Winding Roads',
    handwritingStyle: 'dancing',
    decorations: ['doodle-heart', 'leaf', 'paper-clip'],
    media: [
      {
        label: 'Travel clip',
        type: 'video',
        src: videoOne,
        caption: 'Shaky, beautiful travel clips that make us smile.',
      },
    ],
  },
  {
    title: 'Small Moments',
    message: "Hi rosee..I can't accept that you are leaving..Your presence meant a lot to me..Namma onna irundha days la memories aa mara pogudhu nu yethuka mudila🥹😖..You are so special to me...Lovvvvv you and miss you so muchhhhhhh🫂😩😘..I will miss everything in you..\n\nby minion-",
    accent: 'Small things, deep roots',
    mood: 'warm',
    layout: 'cover',
    notes: ['late-night talks', 'food runs', 'inside jokes', 'long walks', 'unexpected laughter'],
    date: 'October 2024',
    location: 'Hostel Balcony',
    handwritingStyle: 'caveat',
    decorations: ['paper-clip', 'doodle-stars', 'coffee-stain'],
    media: [
      {
        label: 'Tiny memory photo',
        type: 'photo',
        src: littleThingPhoto1,
        caption: 'Siriya visayangal, periya ninaivugal (Small things, forever warm)',
      },
      {
        label: 'Tiny memory photo two',
        type: 'photo',
        src: littleThingPhoto2,
        caption: 'Enrum manadhil nirkum (Still feels warm)',
      },
    ],
  },
  {
    title: 'Nandri Nanba',
    message: "Eyyyy roshhaaaniiiiiii🥰 Canagaratasssss deee erumaaa happy for you place aanathukuu🥳. Hope you keep reaching greater and greater heights❤️. Wishing you all the best!!!🫂 You deserve all the good thingsss😚.Nee Chennaii vaa nama ooru sutharom.Maja pandromm💃🏻💃🏻Lovee you dee chelloooo😍.Can’t wait to see you in Chennai -Sowbiii😁-",
    accent: 'A handwritten letter for the heart',
    mood: 'glow',
    layout: 'letter',
    date: 'November 2024',
    location: 'Quiet Corners',
    handwritingStyle: 'reenie',
    decorations: ['pressed-flower', 'doodle-heart'],
    media: [
      {
        label: 'Letter seal photo',
        type: 'photo',
        src: thankYouPhoto,
        caption: 'Vaarthaiyila solla mudiyadha anbu... (Unspoken gratitude)',
      },
    ],
  },
  {
    title: 'Overlapping Frames',
    message: "To the one who made me comfortable to share alll myyyy shittiest stories and felt like home, I never thought I'd missss you like this🥲 As u step into next stage of your lifeeee I wishh youuu only happinessss.. And we are always just a call awayyyyy💗Thankyouuu for being youuuuu and we are always there for youuu! I hateeee youuu😘\n\n-by koushi-",
    accent: 'A collage of proof',
    mood: 'light',
    layout: 'collage',
    date: 'December 2024',
    location: 'Everywhere',
    handwritingStyle: 'dancing',
    decorations: ['coffee-stain', 'stamp', 'paper-clip'],
    media: [
      {
        label: 'Collage photo A',
        type: 'photo',
        src: collagePhoto1,
        caption: 'Muga ninaivugal (One picture, a thousand reminders)',
      },
      {
        label: 'Collage photo B',
        type: 'photo',
        src: collagePhoto2,
        caption: 'Kaalathil karayadha naatkal (Softening time)',
      },
    ],
  },
  {
    title: 'Moving Memory',
    message: "Happy for you ❤️\n\nFirst of all, congratulations on getting placed! 🥹❤️ I'm genuinely so happy for you. I hope this new journey brings you everything you've prayed for, along with countless surprises, happiness, and success.\n\nI don't really know what I'm feeling right now, but my heart feels heavy. I never thought we'd reach this point so soon, where we'd have to choose different paths.\n\nI just hope our friendship never changes. I know... if I say \"I'll miss you,\" you'll probably tease me, so I won't say it. 😒 But just know that I'll always be there whenever you need me.\n\nI'm sorry if I've ever hurt you, knowingly or unknowingly. And thank you... thank you for every laugh, every conversation, every memory, and for simply being part of my life.\n\nI'm really lucky to have you as my friend. ❤️\n\nTake care of yourself, keep smiling, and don't forget me.\n\nAnd... okay, I'll say it just this once.\n\nI miss you already. ❤️\n\n-by sumi-",
    accent: 'Moving page',
    mood: 'warm',
    layout: 'video',
    date: 'January 2025',
    location: 'Under the Stars',
    handwritingStyle: 'caveat',
    decorations: ['leaf', 'doodle-stars'],
    media: [
      {
        label: 'Moving memory clip',
        type: 'video',
        src: videoTwo,
        caption: 'This reel gets the space to breathe on its own.',
      },
    ],
  },
  {
    title: 'Through the Rain',
    message: "Rosee uhhh❤. First of all congrats dd place anadhuku🥳. Ipa unaku konja relief ah irukum nu namburen. Company poi neriya learn paniko edhum potu think panadha elama theliva yosichu panu. Edhan irundhalum engaluku kooptu solu suma share panamalam irukadha.ok va. Aprm main ah health ah pathuko dd. Future ah 5 to 6 kids pethuka venama😅. Seri Seri Vera Ena solradhunu therila nyabaga vandha msg podren. Aprm anga poi unaku pudicha Mari iru yaru edhu una judge panalum edhum kandukadha. Un work la focused ah iru and then nalla enjoyy panu 😌. Remaining thought lam diary la eluthi kudukuren. D aprm marakama treat uh machii😁.  Happyyy journeyy d rosee uhh❤🫂😘.      \n\nBy Vishaaa😎-",
    accent: 'Soft piano, heavier skies',
    mood: 'dark',
    layout: 'letter',
    date: 'February 2025',
    location: 'Rainy Streets',
    handwritingStyle: 'reenie',
    decorations: ['paper-clip', 'coffee-stain', 'leaf'],
    media: [
      {
        label: 'Hard times photo one',
        type: 'photo',
        src: hardTimesPhoto1,
        caption: 'Kavalaigalai pagirndhu... (Stood through the heavy days)',
      },
      {
        label: 'Hard times photo two',
        type: 'photo',
        src: hardTimesPhoto2,
        caption: 'Thunaiyaaga nindrom (Soft support in hard weather)',
      },
    ],
  },
  {
    title: 'Different Paths',
    message: 'Distance only changes where we meet, never why we became friends.',
    accent: 'Two roads, still connected',
    mood: 'glow',
    layout: 'roads',
    date: 'March 2025',
    location: 'The Crossroads',
    handwritingStyle: 'dancing',
    decorations: ['stamp', 'sticker-travel', 'doodle-stars'],
    media: [
      {
        label: 'Promise road photo',
        type: 'photo',
        src: roadsPhoto1,
        caption: 'Paathaigal pirindhalum payanam thodarum (Drifting paths, unbroken thread)',
      },
    ],
  },
  {
    title: 'A Promise',
    message: 'Until we meet again, keep the little promises, the silly photos, and the videos that make the distance smaller.',
    accent: 'Cards for the future',
    mood: 'warm',
    layout: 'promise',
    date: 'Future',
    location: 'Next Destination',
    handwritingStyle: 'caveat',
    decorations: ['doodle-heart', 'pressed-flower', 'paper-clip'],
    media: [
      {
        label: 'Promise photo',
        type: 'photo',
        src: roadsPhoto2,
        caption: 'Meendum sandhippom endra nambikkaiyil... (One more photo for later)',
      },
    ],
  },
  {
    title: 'Last Message Reel',
    message: 'Vaazhkai nammai vera vera paathaiku azhaithu sendraalum, nam manadhu eppothum inaindhe thaan irukkum. Unnai pirindhu selvadhu valithaalum, intha natpu en thunaikku eppothum irukkum.',
    accent: 'A quiet reel',
    mood: 'glow',
    layout: 'video',
    date: 'July 2025',
    location: 'Final Chapter',
    handwritingStyle: 'reenie',
    decorations: ['pressed-flower', 'leaf', 'doodle-heart'],
    media: [
      {
        label: 'Final video message',
        type: 'video',
        src: videoThree,
        caption: 'A final quiet space for the heart.',
      },
    ],
  },
  {
    title: 'Not Goodbye',
    message: 'No matter where life takes us, thank you for becoming one of the most beautiful chapters of my life. This is not goodbye. It is only see you in our next adventure.',
    accent: 'A closing that glows',
    mood: 'glow',
    layout: 'cover',
    date: 'Always',
    location: 'In Our Hearts',
    handwritingStyle: 'dancing',
    decorations: ['stamp', 'doodle-heart', 'pressed-flower'],
    media: [
      {
        label: 'Last page photo',
        type: 'photo',
        src: coverPhoto,
        caption: 'Mudivillaa natpin ninaivu (Keeps the stars a little longer)',
      },
    ],
  },
]

const closingLines = [
  "If I had to live this life again...",
  "I'd still choose you as my best friend.",
  'Forever grateful ❤️',
]

function App() {
  const [open, setOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [subPage, setSubPage] = useState<'left' | 'right'>('left')
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [muted, setMuted] = useState(false)
  const [lightbox, setLightbox] = useState<MediaItem | null>(null)
  const [closing, setClosing] = useState(false)
  const [storyEnded, setStoryEnded] = useState(false)
  const [typedThankYou, setTypedThankYou] = useState('')
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  const musicRef = useRef<HTMLAudioElement | null>(null)

  const activePage = pages[currentPage]

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    if (!open) {
      musicRef.current?.pause()
      return
    }

    if (!musicRef.current) {
      musicRef.current = new Audio(MUSIC_SRC)
      musicRef.current.loop = true
      musicRef.current.preload = 'auto'
    }

    musicRef.current.volume = muted ? 0 : activePage?.mood === 'dark' ? 0.42 : 0.68

    if (muted) {
      musicRef.current.pause()
      return
    }

    musicRef.current.play().catch(() => {})

    return () => {
      musicRef.current?.pause()
    }
  }, [activePage?.mood, muted, open])

  useEffect(() => {
    if (!open) {
      setTypedThankYou('')
      return
    }

    if (currentPage === 5) {
      const line = pages[5].message
      let index = 0
      setTypedThankYou('')
      const timer = window.setInterval(() => {
        index += 1
        setTypedThankYou(line.slice(0, index))
        if (index >= line.length) {
          window.clearInterval(timer)
        }
      }, 34)

      return () => window.clearInterval(timer)
    }

    setTypedThankYou('')
  }, [currentPage, open])

  useEffect(() => {
    if (!storyEnded) return

    const reveal = window.setTimeout(() => {
      setClosing(true)
    }, 2200)

    const finish = window.setTimeout(() => {
      setClosing(false)
    }, 6200)

    return () => {
      window.clearTimeout(reveal)
      window.clearTimeout(finish)
    }
  }, [storyEnded])

  const progress = useMemo(() => ((currentPage + 1) / pages.length) * 100, [currentPage])
  const countdown = useMemo(() => getCountdownText(), [])

  const startJournal = async () => {
    setOpen(true)
    setMuted(false)
    setStoryEnded(false)
    setClosing(false)
    setSubPage('left')
    if (!musicRef.current) {
      musicRef.current = new Audio(MUSIC_SRC)
      musicRef.current.loop = true
      musicRef.current.preload = 'auto'
    }
    musicRef.current.volume = activePage.mood === 'dark' ? 0.42 : 0.68
    await musicRef.current.play().catch(() => {})
  }

  const goNext = () => {
    if (isMobile) {
      if (subPage === 'left') {
        setDirection('next')
        setSubPage('right')
      } else {
        if (currentPage === pages.length - 1) {
          setStoryEnded(true)
          return
        }
        setDirection('next')
        setSubPage('left')
        setCurrentPage((value) => Math.min(value + 1, pages.length - 1))
      }
    } else {
      if (currentPage === pages.length - 1) {
        setStoryEnded(true)
        return
      }
      setDirection('next')
      setCurrentPage((value) => Math.min(value + 1, pages.length - 1))
    }
  }

  const goPrev = () => {
    if (isMobile) {
      if (subPage === 'right') {
        setDirection('prev')
        setSubPage('left')
      } else {
        if (currentPage === 0) return
        setDirection('prev')
        setSubPage('right')
        setCurrentPage((value) => Math.max(value - 1, 0))
      }
    } else {
      if (currentPage === 0) return
      setDirection('prev')
      setCurrentPage((value) => Math.max(value - 1, 0))
    }
  }

  return (
    <div className="journal-shell">
      <div className="wood-table" />
      <div className="dust-layer" />
      <div className="warm-desk-glow" />
      <header className="topbar">
        <button className="pill-button" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
        <button className="pill-button" type="button" onClick={() => setMuted((value) => !value)}>
          {muted ? 'Unmute music' : 'Mute music'}
        </button>
      </header>

      <AnimatePresence mode="wait">
        {!open ? (
          <motion.main
            key="cover"
            className="landing-stage"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02, filter: 'blur(6px)' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="cover-wrap">
              <motion.div
                className="closed-journal"
                animate={{ rotate: [0, -1.1, 0.8, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="journal-spine" />
                <div className="journal-label">
                  <span>Our journal</span>
                  <small>pressed flowers, tiny stars, and every road between us</small>
                </div>
              </motion.div>

              <motion.div className="landing-copy" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
                <p className="intro-quote">
                  Some stories don't end.
                  <br />
                  They simply continue on different roads.
                </p>
                <button className="open-button" type="button" onClick={startJournal}>
                  Open our journal ❤️
                </button>
              </motion.div>
            </div>
          </motion.main>
        ) : (
          <motion.main
            key="book"
            className="book-stage"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className={`book-frame ${storyEnded ? 'closing' : ''}`}>
              <div className="book-glow" />
              <motion.div className="page-backdrop" animate={{ opacity: activePage.mood === 'dark' ? 1 : 0.7 }} />

              <div className="book-controls">
                <button className="arrow-button" type="button" onClick={goPrev} disabled={currentPage === 0 && (!isMobile || subPage === 'left')}>
                  ←
                </button>
                <div className="page-counter">
                  {isMobile ? (
                    <span>Page {currentPage * 2 + (subPage === 'left' ? 1 : 2)} of {pages.length * 2}</span>
                  ) : (
                    <span>Spread {currentPage + 1} of {pages.length}</span>
                  )}
                </div>
                <button className="arrow-button" type="button" onClick={goNext}>
                  {currentPage === pages.length - 1 && (!isMobile || subPage === 'right') ? 'Close' : '→'}
                </button>
              </div>

              <div className="progress-bar">
                <motion.span 
                  className="progress-fill" 
                  animate={{ 
                    width: `${isMobile ? (((currentPage * 2 + (subPage === 'left' ? 1 : 2)) / (pages.length * 2)) * 100) : progress}%` 
                  }} 
                  transition={{ duration: 0.45 }} 
                />
              </div>

              <div className={`open-book ${activePage.mood}`}>
                {isMobile ? (
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={`${currentPage}-${subPage}`}
                      className="book-spread-mobile"
                      custom={direction}
                      initial={{ rotateY: direction === 'next' ? 90 : -90, opacity: 0 }}
                      animate={{ rotateY: 0, opacity: 1 }}
                      exit={{ rotateY: direction === 'next' ? -90 : 90, opacity: 0 }}
                      transition={{ duration: 0.5, ease: 'easeInOut' }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      onDragEnd={(_e, info) => {
                        if (info.offset.x < -60) {
                          goNext()
                        } else if (info.offset.x > 60) {
                          goPrev()
                        }
                      }}
                    >
                      {subPage === 'left' ? (
                        <LeftPage
                          page={activePage}
                          typedThankYou={typedThankYou}
                        />
                      ) : (
                        <RightPage
                          page={activePage}
                          countdown={countdown}
                          onOpenMedia={setLightbox}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={currentPage}
                      className="book-spread"
                      custom={direction}
                      initial={{ rotateY: direction === 'next' ? 45 : -45, opacity: 0, scale: 0.98 }}
                      animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                      exit={{ rotateY: direction === 'next' ? -45 : 45, opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                    >
                      <LeftPage
                        page={activePage}
                        typedThankYou={typedThankYou}
                      />
                      <div className="book-spine-divider" />
                      <RightPage
                        page={activePage}
                        countdown={countdown}
                        onOpenMedia={setLightbox}
                      />
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>

              <div className="page-dots" aria-hidden="true">
                {pages.map((page, index) => (
                  <button
                    key={page.title}
                    type="button"
                    className={index === currentPage ? 'dot active' : 'dot'}
                    onClick={() => {
                      setDirection(index > currentPage ? 'next' : 'prev')
                      setCurrentPage(index)
                      setSubPage('left')
                    }}
                  />
                ))}
              </div>
            </div>

            {storyEnded ? (
              <motion.div className="afterword" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="afterword-backdrop" />
                <AnimatePresence mode="wait">
                  {closing ? (
                    <motion.div
                      key="closing"
                      className="closing-copy"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      {closingLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="final"
                      className="final-note"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <p>If I had to live this life again...</p>
                      <p>I’d still choose you as my best friend.</p>
                      <p>Forever grateful ❤️</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : null}
          </motion.main>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {lightbox ? (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="lightbox-card"
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 8 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="lightbox-close" type="button" onClick={() => setLightbox(null)}>
                Close
              </button>
              {lightbox.type === 'video' ? (
                <video controls autoPlay playsInline src={lightbox.src} className="lightbox-media" />
              ) : lightbox.type === 'audio' ? (
                <div className="lightbox-audio">
                  <p>{lightbox.caption}</p>
                  {lightbox.src === '#' ? (
                    <div className="audio-placeholder lightbox-audio-placeholder">
                      <span>Placeholder for a voice memo</span>
                      <small>Replace with an uploaded mp3, wav, or m4a file</small>
                    </div>
                  ) : (
                    <audio controls src={lightbox.src} />
                  )}
                </div>
              ) : (
                <img className="lightbox-media" src={lightbox.src} alt={lightbox.label} />
              )}
              <p className="lightbox-caption">{lightbox.caption}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

function LeftPage({
  page,
  typedThankYou,
}: {
  page: JournalPage
  typedThankYou: string
}) {
  const fontClass = page.handwritingStyle === 'caveat' ? 'font-caveat' : page.handwritingStyle === 'reenie' ? 'font-reenie' : 'font-dancing';

  return (
    <div className={`diary-page left-page ${page.mood}`}>
      <div className="paper-grain" />
      
      <div className="page-header-stamp">
        {page.location && <span className="loc-stamp">{page.location}</span>}
        {page.date && <span className="date-stamp">{page.date}</span>}
      </div>

      <div className="page-content-vertical">
        <span className="page-accent-top">{page.accent}</span>
        <h2 className="chapter-title">{page.title}</h2>
        <p className="memory-text">
          {page.title === 'Nandri Nanba' ? typedThankYou || page.message : page.message}
        </p>

        {page.notes && page.notes.length > 0 && (
          <div className="handwritten-notes-container">
            {page.notes.map((note, index) => (
              <span key={note} className={`handwritten-note note-angle-${index % 3} ${fontClass}`}>
                {note}
              </span>
            ))}
          </div>
        )}

        {page.title === 'A Promise' && (
          <div className="promise-interactive-badge">
            <span className="sketch-text">Wait for me...</span>
          </div>
        )}
      </div>

      {page.decorations?.map((dec, i) => (
        <DecorationElement key={i} type={dec} index={i} side="left" />
      ))}
    </div>
  )
}

function RightPage({
  page,
  countdown,
  onOpenMedia,
}: {
  page: JournalPage
  countdown: string
  onOpenMedia: (item: MediaItem) => void
}) {
  return (
    <div className={`diary-page right-page ${page.mood}`}>
      <div className="paper-grain" />
      
      <div className="media-container-scrapbook">
        {page.layout === 'video' ? (
          <VideoReel item={page.media[0]} onOpenMedia={onOpenMedia} />
        ) : page.layout === 'timeline' ? (
          <TimelineScrapbook page={page} onOpenMedia={onOpenMedia} />
        ) : page.layout === 'roads' ? (
          <RoadsScrapbook page={page} onOpenMedia={onOpenMedia} />
        ) : page.layout === 'promise' ? (
          <PromiseScrapbook page={page} countdown={countdown} onOpenMedia={onOpenMedia} />
        ) : (
          <PolaroidCollage page={page} onOpenMedia={onOpenMedia} />
        )}
      </div>

      {page.title === 'Through the Rain' && <RainGraphic />}

      {page.decorations?.map((dec, i) => (
        <DecorationElement key={i} type={dec} index={i} side="right" />
      ))}
    </div>
  )
}

function DecorationElement({ 
  type, 
  index, 
  side 
}: { 
  type: 'pressed-flower' | 'coffee-stain' | 'paper-clip' | 'stamp' | 'doodle-stars' | 'doodle-heart' | 'sticker-travel' | 'leaf'
  index: number
  side: 'left' | 'right' 
}) {
  const className = `scrapbook-dec dec-${type} dec-side-${side} dec-index-${index}`
  
  return (
    <div className={className} aria-hidden="true">
      {type === 'coffee-stain' && (
        <svg viewBox="0 0 100 100" className="svg-coffee-stain">
          <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(111, 78, 55, 0.16)" strokeWidth="3" strokeDasharray="30 10 15 5" />
          <path d="M 30,30 Q 50,20 70,30" fill="none" stroke="rgba(111, 78, 55, 0.08)" strokeWidth="1.5" />
          <circle cx="52" cy="48" r="34" fill="none" stroke="rgba(111, 78, 55, 0.08)" strokeWidth="1" />
        </svg>
      )}
      {type === 'doodle-stars' && (
        <div className="doodle-stars-dgn">✦ ✧ ✦</div>
      )}
      {type === 'doodle-heart' && (
        <div className="doodle-heart-dgn">♥</div>
      )}
      {type === 'paper-clip' && (
        <div className="metallic-paper-clip" />
      )}
      {type === 'pressed-flower' && (
        <div className="flower-pressed-dgn" />
      )}
      {type === 'leaf' && (
        <div className="leaf-pressed-dgn" />
      )}
      {type === 'stamp' && (
        <div className="postage-stamp-dgn">
          <div className="stamp-inner">
            <span className="stamp-text">ROSHINI</span>
            <small className="stamp-price">2026</small>
          </div>
        </div>
      )}
      {type === 'sticker-travel' && (
        <div className="travel-sticker-dgn">
          <span>BOARDING PASS</span>
          <small>ADVENTURE</small>
        </div>
      )}
    </div>
  )
}

function PolaroidCollage({
  page,
  onOpenMedia,
}: {
  page: JournalPage
  onOpenMedia: (item: MediaItem) => void
}) {
  const count = page.media.length
  const isMobileLocal = typeof window !== 'undefined' && window.innerWidth <= 768

  return (
    <div className={`polaroid-collage-layout count-${count}`}>
      {page.media.map((item, index) => {
        // dynamic offset coordinates for overlapping scrapbook effect on desktop
        const offset =
          count === 1
            ? { x: 0, y: 0, rotate: 0 }
            : count === 2
            ? { x: index === 0 ? -40 : 40, y: index === 0 ? -15 : 15, rotate: index === 0 ? -4 : 4 }
            : { x: index === 0 ? -60 : index === 1 ? 60 : -10, y: index === 0 ? -30 : index === 1 ? -10 : 40, rotate: index === 0 ? -5 : index === 1 ? 4 : -2 }

        return (
          <motion.div
            key={`${item.label}-${index}`}
            className={`polaroid-frame count-${count} polaroid-pos-${index}`}
            animate={{
              x: isMobileLocal ? 0 : offset.x,
              y: isMobileLocal ? 0 : offset.y,
              rotate: isMobileLocal ? 0 : offset.rotate,
            }}
            whileHover={{
              scale: 1.08,
              zIndex: 15,
              x: isMobileLocal ? 0 : offset.x,
              y: isMobileLocal ? 0 : offset.y,
              rotate: 0,
            }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          >
            <div className="washi-tape-strip top-center" />
            <button className="polaroid-btn" type="button" onClick={() => onOpenMedia(item)}>
              <img src={item.src} alt={item.label} className="polaroid-img" />
            </button>
            <div className="polaroid-caption">{item.caption}</div>
          </motion.div>
        )
      })}
    </div>
  )
}

function VideoReel({
  item,
  onOpenMedia,
}: {
  item: MediaItem
  onOpenMedia: (item: MediaItem) => void
}) {
  return (
    <div className="video-reel-frame">
      <div className="film-sprockets top" />
      <div className="film-container">
        <video src={item.src} className="film-video-preview" muted loop playsInline />
        <button className="film-play-btn" type="button" onClick={() => onOpenMedia(item)} aria-label="Play video">
          <span className="play-icon">▶</span>
        </button>
      </div>
      <div className="film-sprockets bottom" />
      <div className="film-caption">{item.caption}</div>
    </div>
  )
}

function TimelineScrapbook({ 
  page, 
  onOpenMedia 
}: { 
  page: JournalPage
  onOpenMedia: (item: MediaItem) => void 
}) {
  return (
    <div className="scrapbook-timeline-container">
      <TimelineGraphic />
      <PolaroidCollage page={page} onOpenMedia={onOpenMedia} />
    </div>
  )
}

function RoadsScrapbook({ 
  page, 
  onOpenMedia 
}: { 
  page: JournalPage
  onOpenMedia: (item: MediaItem) => void 
}) {
  return (
    <div className="scrapbook-roads-container">
      <RoadsGraphic />
      <PolaroidCollage page={page} onOpenMedia={onOpenMedia} />
    </div>
  )
}

function PromiseScrapbook({ 
  page, 
  countdown, 
  onOpenMedia 
}: { 
  page: JournalPage
  countdown: string
  onOpenMedia: (item: MediaItem) => void 
}) {
  return (
    <div className="scrapbook-promise-container">
      <PromiseGraphic countdown={countdown} />
      <PolaroidCollage page={page} onOpenMedia={onOpenMedia} />
    </div>
  )
}

function TimelineGraphic() {
  return (
    <div className="timeline-graphic-scrap" aria-hidden="true">
      <span className="timeline-label left">home</span>
      <span className="timeline-label right">far away</span>
      <div className="route-line" />
      <div className="route-node start" />
      <div className="route-node middle" />
      <div className="route-node end" />
    </div>
  )
}

function RoadsGraphic() {
  return (
    <div className="roads-graphic-scrap" aria-hidden="true">
      <div className="road road-left" />
      <div className="road road-right" />
      <div className="glowing-thread" />
      <div className="road-label left">my path</div>
      <div className="road-label right">your path</div>
    </div>
  )
}

function PromiseGraphic({ countdown }: { countdown: string }) {
  return (
    <div className="promise-graphic-scrap" aria-hidden="true">
      <div className="promise-card">until we meet again...</div>
      <div className="countdown-badge">{countdown}</div>
    </div>
  )
}

function RainGraphic() {
  return (
    <div className="rain-window" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, index) => (
        <span key={index} style={{ left: `${index * 5.5}%`, animationDelay: `${index * 0.18}s` }} />
      ))}
    </div>
  )
}

function getCountdownText() {
  const target = new Date()
  target.setDate(target.getDate() + 128)
  const diff = target.getTime() - Date.now()

  const days = Math.max(0, Math.floor(diff / 86400000))
  const hours = Math.max(0, Math.floor((diff % 86400000) / 3600000))
  const minutes = Math.max(0, Math.floor((diff % 3600000) / 60000))

  return `${days}d ${hours}h ${minutes}m`
}

export default App