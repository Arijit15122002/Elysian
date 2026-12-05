import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { useSelector } from 'react-redux'

import videoBG from '../../assets/videoplayback.webm'
import { HomeScreenImagesArray } from '../../constants/Constant'

const rise = {
	hidden: { opacity: 0, y: 28 },
	show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

const group = {
	hidden: {},
	show: { transition: { staggerChildren: 0.1 } },
}

const features = ['Stories', 'Chat', 'Explore People']

const primaryButton = 'inline-block radio font-semibold text-center bg-[#111111] text-white dark:bg-white dark:text-black px-8 py-4 rounded-full shadow-lg shadow-black/30 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-500/30 duration-300'
const secondaryButton = 'inline-block radio font-semibold text-center border-2 border-[#111111] text-[#111111] dark:border-white dark:text-white px-8 py-4 rounded-full hover:-translate-y-1 duration-300'

function Clock () {

	const [time, setTime] = useState(new Date())

	useEffect(() => {
		const timerId = setInterval(() => setTime(new Date()), 1000)
		return () => clearInterval(timerId)
	}, [])

	return (
		<div className='flex items-center gap-2 bg-black/70 backdrop-blur-md text-white px-4 py-2 rounded-full kanit tabular-nums text-sm'>
			<span className='w-2 h-2 rounded-full bg-[#75ffcf] animate-pulse' />
			{time.toLocaleTimeString('en-GB')}
		</div>
	)
}

function AuthModal ({ onClose }) {

	useEffect(() => {
		const handleKey = (e) => e.key === 'Escape' && onClose()
		window.addEventListener('keydown', handleKey)
		return () => window.removeEventListener('keydown', handleKey)
	}, [onClose])

	return (
		<motion.div
			className='fixed inset-0 z-[60] flex items-center justify-center p-5 bg-black/60 backdrop-blur-md'
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			onClick={onClose}
		>
			<motion.div
				role='dialog'
				aria-modal='true'
				aria-label='Log in or register'
				className='relative w-full max-w-[720px] max-h-full overflow-y-auto grid sm:grid-cols-2 gap-4 p-4 pt-16 rounded-[2rem] bg-[#f7f7f7] dark:bg-[#1b1b1b] shadow-2xl'
				initial={{ y: 60, scale: 0.95 }}
				animate={{ y: 0, scale: 1 }}
				exit={{ y: 40, scale: 0.97 }}
				transition={{ type: 'spring', stiffness: 260, damping: 24 }}
				onClick={(e) => e.stopPropagation()}
			>
				<button
					type='button'
					onClick={onClose}
					aria-label='Close'
					className='absolute top-3 right-4 w-10 h-10 rounded-full bg-[#111111] text-white dark:bg-white dark:text-black text-2xl leading-none'
				>
					&times;
				</button>

				<div className='flex flex-col items-center justify-between gap-6 text-center bg-white rounded-3xl px-6 py-8 shadow-md shadow-black/10'>
					<div>
						<h2 className='anton text-2xl text-[#232323]'>Already Elysian?</h2>
						<p className='kanit text-lg text-[#555555]'>Enter now</p>
					</div>
					<Link to='/login' className='w-full dosis font-bold text-lg text-white bg-[#111111] py-3 rounded-xl hover:opacity-90'>
						LOG IN
					</Link>
				</div>

				<div className='flex flex-col items-center justify-between gap-6 text-center bg-[#111111] rounded-3xl px-6 py-8 shadow-md shadow-black/30'>
					<div className='text-white'>
						<h2 className='anton text-2xl'>New here?</h2>
						<p className='kanit text-lg text-[#75ffcf]'>Create your story.</p>
					</div>
					<Link to='/signup' className='w-full dosis font-bold text-lg text-black bg-[#75ffcf] py-3 rounded-xl hover:opacity-90'>
						REGISTER
					</Link>
				</div>
			</motion.div>
		</motion.div>
	)
}

function Home () {

	const loggedIn = useSelector(state => state.auth.loggedIn)

	const [randomImage] = useState(() => HomeScreenImagesArray[Math.floor(Math.random() * HomeScreenImagesArray.length)])
	const [openForm, setOpenForm] = useState(false)

	return (
		<MotionConfig reducedMotion='user'>
			<main className='relative w-full min-h-screen pt-[70px] overflow-hidden'>

				{/* Background glow */}
				<div className='pointer-events-none absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-emerald-300/30 dark:bg-emerald-500/15 blur-[110px]' />
				<div className='pointer-events-none absolute -bottom-40 right-0 w-[520px] h-[520px] rounded-full bg-indigo-300/25 dark:bg-indigo-500/15 blur-[120px]' />

				<motion.div
					className='relative mx-auto max-w-[1400px] lg:min-h-[calc(100vh-70px)] grid items-center gap-10 px-6 lg:px-10 py-8 md:grid-cols-2 lg:grid-cols-[1.15fr_0.9fr_0.85fr]'
					variants={group}
					initial='hidden'
					animate='show'
				>

					{/* HEADLINE */}
					<motion.section variants={group} className='flex flex-col items-start gap-6 md:col-span-2 lg:col-span-1'>
						<motion.span variants={rise} className='dosis font-bold uppercase tracking-[0.25em] text-xs px-4 py-2 rounded-full bg-emerald-100 text-[#0f4b36] dark:bg-emerald-400/10 dark:text-[#75ffcf]'>
							The social hub for dreamers
						</motion.span>

						<motion.h1 variants={rise} className='text-[#111111] dark:text-white leading-[1.05]'>
							<span className='block radio font-bold text-3xl lg:text-4xl text-[#555555] dark:text-[#999999]'>Where</span>
							<span className='block anton text-[3.4rem] sm:text-7xl lg:text-[4.2rem] xl:text-[5.2rem]'>Connections</span>
							<span className='block protest text-5xl lg:text-6xl bg-gradient-to-r from-emerald-500 to-indigo-500 bg-clip-text text-transparent pb-2'>Ignite</span>
						</motion.h1>

						<motion.p variants={rise} className='kanit text-lg lg:text-xl max-w-[460px] text-[#555555] dark:text-[#bbbbbb]'>
							Show the world the stories of your dreams, and meet the people who share them.
						</motion.p>

						<motion.div variants={rise} className='flex flex-wrap gap-4'>
							{loggedIn ? (
								<Link to='/feed' className={primaryButton}>Proceed to Dashboard</Link>
							) : (
								<>
									<button type='button' onClick={() => setOpenForm(true)} className={primaryButton}>Start Now &rarr;</button>
									<Link to='/login' className={secondaryButton}>Log In</Link>
								</>
							)}
						</motion.div>

						<motion.ul variants={rise} className='flex flex-wrap gap-x-6 gap-y-2 dosis font-semibold text-[#333333] dark:text-[#dddddd]'>
							{features.map(feature => (
								<li key={feature} className='flex items-center gap-2'>
									<span className='w-1.5 h-1.5 rounded-full bg-emerald-500' />
									{feature}
								</li>
							))}
						</motion.ul>
					</motion.section>

					{/* PORTRAIT */}
					<motion.section variants={rise} className='group relative w-full max-w-[440px] mx-auto h-[460px] lg:h-[min(76vh,640px)] rounded-[2rem] overflow-hidden bg-gradient-to-br from-emerald-900 via-[#1b1b1b] to-indigo-900 shadow-2xl shadow-black/30'>
						<div
							className='absolute inset-0 bg-cover bg-center group-hover:scale-105 duration-700'
							style={{ backgroundImage: `url("${randomImage?.url}")` }}
						/>
						<div className='absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent' />
						<div className='absolute top-4 right-4'><Clock /></div>
						<div className='absolute bottom-6 left-6 right-6 text-white'>
							<p className='anton text-4xl'>Your world.</p>
							<p className='dosis text-2xl'>Your story.</p>
						</div>
					</motion.section>

					{/* VIDEO AND QUOTE */}
					<motion.section variants={group} className='w-full max-w-[440px] mx-auto flex flex-col gap-5 p-4 rounded-[2rem] bg-green-200 dark:bg-emerald-950/70 shadow-xl shadow-black/10'>
						<motion.div variants={rise} className='relative h-[240px] lg:h-[min(34vh,300px)] rounded-3xl overflow-hidden bg-[#232323]'>
							<video src={videoBG} autoPlay loop muted playsInline className='absolute inset-0 w-full h-full object-cover' />
							<div className='absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 to-transparent text-white'>
								<p className='anton text-3xl'>Spark your story.</p>
								<p className='dosis font-bold text-xl'>with connections.</p>
							</div>
						</motion.div>

						<motion.figure variants={rise} className='rounded-3xl bg-[#111111] dark:bg-[#efefef] p-6'>
							<blockquote className='dosis text-xl font-semibold text-white dark:text-black'>
								&ldquo;A stranger is a friend you haven&apos;t met yet.&rdquo;
							</blockquote>
							<figcaption className='protest text-right mt-2 text-[#75ffcf] dark:text-[#107954]'>- Will Rogers</figcaption>
							<p className='anton text-lg mt-4 text-[#cccccc] dark:text-[#555555]'>
								Then, what are you waiting for? <span className='kanit font-bold text-[#75ffcf] dark:text-[#107954]'>Meet &apos;em.</span>
							</p>
						</motion.figure>
					</motion.section>
				</motion.div>

				<AnimatePresence>
					{openForm && <AuthModal onClose={() => setOpenForm(false)} />}
				</AnimatePresence>
			</main>
		</MotionConfig>
	)
}

export default Home
