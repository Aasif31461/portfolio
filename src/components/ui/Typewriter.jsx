import React, { useState, useEffect } from 'react';

const Typewriter = ({ words, wait = 3000 }) => {
    const [txt, setTxt] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [wordIndex, setWordIndex] = useState(0);
    const [typingSpeed, setTypingSpeed] = useState(150);

    useEffect(() => {
        const handleType = () => {
            const current = wordIndex % words.length;
            const fullTxt = words[current];

            if (isDeleting) {
                setTxt(fullTxt.substring(0, txt.length - 1));
                setTypingSpeed(50); // Speed up deletion
            } else {
                setTxt(fullTxt.substring(0, txt.length + 1));
                setTypingSpeed(150); // Normal typing speed
            }

            if (!isDeleting && txt === fullTxt) {
                // Finished typing word, wait before deleting
                setTypingSpeed(wait);
                setIsDeleting(true);
            } else if (isDeleting && txt === '') {
                // Finished deleting, move to next word
                setIsDeleting(false);
                setWordIndex(wordIndex + 1);
                setTypingSpeed(500); // Pause before typing next
            }
        };

        const timer = setTimeout(handleType, typingSpeed);
        return () => clearTimeout(timer);
    }, [txt, isDeleting, wordIndex, words, wait, typingSpeed]);

    return (
        <span className="inline-block min-h-[1.5em] text-blue-400 font-bold border-r-2 border-slate-400 pr-1 animate-pulse-cursor align-middle">
            {txt}
        </span>
    );
};

export default Typewriter;
