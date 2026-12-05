import React from 'react'
import { useTheme } from '../../context/contextAPI.js'

import './SplashScreen.css'

const BLOB_PATH = 'M16 28.776C18.087 28.923 20.226 28.554 22.064 27.554C23.891 26.56 25.302 24.941 26.351 23.145C27.36 21.417 27.606 19.422 27.965 17.453C28.342 15.381 28.881 13.327 28.518 11.253C28.118 8.967 27.768 6.158 25.779 4.962C23.705 3.716 21.041 5.56 18.635 5.311C16.641 5.105 14.956 3.67 12.952 3.635C10.662 3.595 8.306 3.921 6.341 5.098C4.236 6.359 2.134 8.128 1.495 10.499C0.858 12.862 2.679 15.152 2.975 17.582C3.271 20.01 1.701 22.906 3.239 24.808C4.808 26.751 7.983 25.99 10.368 26.731C12.303 27.333 13.978 28.634 16 28.776Z'

const WORD = 'Elysian'

function SplashScreen () {

    const { theme } = useTheme()
    const isDark = theme === 'dark'

    return (
        <div
            className='es-splash flex flex-col w-screen h-screen justify-center items-center gap-4'
            style={{
                '--es-ink': isDark ? '#ffffff' : '#232323',
                '--es-paper': isDark ? '#232323' : '#ffffff',
            }}
        >
            <div className='es-mark'>
                <span className='es-glow' />
                <span className='es-ring' />
                <span className='es-ring es-ring-late' />

                <svg
                    className='es-logo'
                    width='112'
                    height='112'
                    viewBox='-8.96 -8.96 81.92 81.92'
                    fill='none'
                    aria-hidden='true'
                >
                    <path className='es-blob' transform='translate(-8.96 -8.96) scale(2.56)' d={BLOB_PATH} />
                    <g className='es-face' strokeWidth='3.456' strokeLinecap='round' strokeLinejoin='round'>
                        <path
                            className='es-draw'
                            pathLength='1'
                            d='M31.67 8.33h.66A23.67 23.67 0 0 1 56 32v13.15a10.52 10.52 0 0 1-10.52 10.52h-27A10.52 10.52 0 0 1 8 45.15V32A23.67 23.67 0 0 1 31.67 8.33z'
                        />
                        <circle className='es-eye' cx='22' cy='30' r='6' />
                        <circle className='es-eye es-eye-right' cx='42' cy='30' r='6' />
                        <path className='es-draw es-antenna' pathLength='1' d='m56 8-4 4' />
                    </g>
                </svg>
            </div>

            <h1 className='es-word grand text-6xl md:text-8xl' aria-label={WORD}>
                {WORD.split('').map((letter, index) => (
                    <span key={index} className='es-letter' style={{ '--i': index }} aria-hidden='true'>
                        {letter}
                    </span>
                ))}
            </h1>

            <span className='es-line' />
        </div>
    )
}

export default SplashScreen
