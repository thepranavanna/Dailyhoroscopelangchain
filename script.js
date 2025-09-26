const horoscopes = {
    aries: "Today is a day to take charge, Aries! Be confident and proactive in your endeavors.",
    taurus: "Taurus, patience will bring you rewards. Avoid rushing into decisions today.",
    gemini: "Communication is key today, Gemini. Reach out and express yourself.",
    cancer: "Cancer, focus on home and family. Emotional connections bring joy.",
    leo: "Leo, your charisma shines today. Lead with creativity and confidence.",
    virgo: "Virgo, organization and attention to detail will help you solve problems.",
    libra: "Libra, seek balance and harmony. Avoid conflicts and maintain peace.",
    scorpio: "Scorpio, embrace transformation. Your intuition will guide you well.",
    sagittarius: "Sagittarius, adventure calls! Explore new ideas or places today.",
    capricorn: "Capricorn, hard work pays off. Stay disciplined and focused.",
    aquarius: "Aquarius, innovation is your strength today. Think outside the box.",
    pisces: "Pisces, your empathy is your superpower. Help someone in need."
};

function showHoroscope(sign) {
    const display = document.getElementById("horoscope");
    display.innerHTML = `<h2>${sign.charAt(0).toUpperCase() + sign.slice(1)}</h2><p>${horoscopes[sign]}</p>`;
}
