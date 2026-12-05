/**
 * Component override for displaying copyright information with customizable text and options.
 * *from growthbyvee*
 * [License](https://www.github.com/growthbyvee)
 */

import * as React from "react"
import { addPropertyControls, ControlType } from "framer"
import { useEffect, useState } from "react"

/**
 * Local Time + Location + Weather
 * Output example: "3:53 PM, South Jakarta, Cloudy 31°C"
 *
 * @framerIntrinsicWidth 220
 * @framerIntrinsicHeight 20
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */

// [label, IANA timezone, latitude, longitude]
// Lat/lon is only used for the weather lookup (Open-Meteo, no API key).
type Zone = [string, string, number, number]

const ZONES: Zone[] = [
    ["Afghanistan", "Asia/Kabul", 34.53, 69.17],
    ["Albania", "Europe/Tirane", 41.33, 19.82],
    ["Algeria", "Africa/Algiers", 36.75, 3.06],
    ["Argentina", "America/Argentina/Buenos_Aires", -34.6, -58.38],
    ["Armenia", "Asia/Yerevan", 40.18, 44.51],
    ["Australia – Sydney", "Australia/Sydney", -33.87, 151.21],
    ["Australia – Perth", "Australia/Perth", -31.95, 115.86],
    ["Austria", "Europe/Vienna", 48.21, 16.37],
    ["Azerbaijan", "Asia/Baku", 40.41, 49.87],
    ["Bahrain", "Asia/Bahrain", 26.23, 50.59],
    ["Bangladesh", "Asia/Dhaka", 23.81, 90.41],
    ["Belarus", "Europe/Minsk", 53.9, 27.57],
    ["Belgium", "Europe/Brussels", 50.85, 4.35],
    ["Bolivia", "America/La_Paz", -16.5, -68.15],
    ["Bosnia and Herzegovina", "Europe/Sarajevo", 43.86, 18.41],
    ["Brazil – São Paulo", "America/Sao_Paulo", -23.55, -46.63],
    ["Brunei", "Asia/Brunei", 4.89, 114.94],
    ["Bulgaria", "Europe/Sofia", 42.7, 23.32],
    ["Cambodia", "Asia/Phnom_Penh", 11.56, 104.92],
    ["Canada – Toronto", "America/Toronto", 43.65, -79.38],
    ["Canada – Vancouver", "America/Vancouver", 49.28, -123.12],
    ["Chile", "America/Santiago", -33.45, -70.67],
    ["China", "Asia/Shanghai", 39.9, 116.41],
    ["Colombia", "America/Bogota", 4.71, -74.07],
    ["Costa Rica", "America/Costa_Rica", 9.93, -84.08],
    ["Croatia", "Europe/Zagreb", 45.81, 15.98],
    ["Cuba", "America/Havana", 23.11, -82.37],
    ["Cyprus", "Asia/Nicosia", 35.19, 33.38],
    ["Czechia", "Europe/Prague", 50.08, 14.44],
    ["Denmark", "Europe/Copenhagen", 55.68, 12.57],
    ["Dominican Republic", "America/Santo_Domingo", 18.49, -69.93],
    ["Ecuador", "America/Guayaquil", -0.18, -78.47],
    ["Egypt", "Africa/Cairo", 30.04, 31.24],
    ["Estonia", "Europe/Tallinn", 59.44, 24.75],
    ["Ethiopia", "Africa/Addis_Ababa", 9.03, 38.74],
    ["Fiji", "Pacific/Fiji", -18.14, 178.44],
    ["Finland", "Europe/Helsinki", 60.17, 24.94],
    ["France", "Europe/Paris", 48.86, 2.35],
    ["Georgia", "Asia/Tbilisi", 41.72, 44.79],
    ["Germany", "Europe/Berlin", 52.52, 13.41],
    ["Ghana", "Africa/Accra", 5.6, -0.19],
    ["Greece", "Europe/Athens", 37.98, 23.73],
    ["Guatemala", "America/Guatemala", 14.63, -90.51],
    ["Hong Kong", "Asia/Hong_Kong", 22.32, 114.17],
    ["Hungary", "Europe/Budapest", 47.5, 19.04],
    ["Iceland", "Atlantic/Reykjavik", 64.15, -21.94],
    ["India", "Asia/Kolkata", 28.61, 77.21],
    ["Indonesia – Jakarta (WIB)", "Asia/Jakarta", -6.21, 106.85],
    ["Indonesia – Bali (WITA)", "Asia/Makassar", -8.65, 115.22],
    ["Indonesia – Jayapura (WIT)", "Asia/Jayapura", -2.53, 140.72],
    ["Iran", "Asia/Tehran", 35.69, 51.39],
    ["Iraq", "Asia/Baghdad", 33.31, 44.37],
    ["Ireland", "Europe/Dublin", 53.35, -6.26],
    ["Israel", "Asia/Jerusalem", 31.77, 35.22],
    ["Italy", "Europe/Rome", 41.9, 12.5],
    ["Jamaica", "America/Jamaica", 18.0, -76.79],
    ["Japan", "Asia/Tokyo", 35.68, 139.69],
    ["Jordan", "Asia/Amman", 31.95, 35.93],
    ["Kazakhstan", "Asia/Almaty", 43.24, 76.89],
    ["Kenya", "Africa/Nairobi", -1.29, 36.82],
    ["Kuwait", "Asia/Kuwait", 29.38, 47.99],
    ["Laos", "Asia/Vientiane", 17.98, 102.63],
    ["Latvia", "Europe/Riga", 56.95, 24.11],
    ["Lebanon", "Asia/Beirut", 33.89, 35.5],
    ["Lithuania", "Europe/Vilnius", 54.69, 25.28],
    ["Luxembourg", "Europe/Luxembourg", 49.61, 6.13],
    ["Malaysia", "Asia/Kuala_Lumpur", 3.14, 101.69],
    ["Maldives", "Indian/Maldives", 4.18, 73.51],
    ["Malta", "Europe/Malta", 35.9, 14.51],
    ["Mexico", "America/Mexico_City", 19.43, -99.13],
    ["Mongolia", "Asia/Ulaanbaatar", 47.89, 106.91],
    ["Morocco", "Africa/Casablanca", 33.57, -7.59],
    ["Myanmar", "Asia/Yangon", 16.84, 96.17],
    ["Nepal", "Asia/Kathmandu", 27.72, 85.32],
    ["Netherlands", "Europe/Amsterdam", 52.37, 4.9],
    ["New Zealand", "Pacific/Auckland", -36.85, 174.76],
    ["Nigeria", "Africa/Lagos", 6.52, 3.38],
    ["Norway", "Europe/Oslo", 59.91, 10.75],
    ["Oman", "Asia/Muscat", 23.59, 58.41],
    ["Pakistan", "Asia/Karachi", 24.86, 67.01],
    ["Panama", "America/Panama", 8.98, -79.52],
    ["Paraguay", "America/Asuncion", -25.26, -57.58],
    ["Peru", "America/Lima", -12.05, -77.04],
    ["Philippines", "Asia/Manila", 14.6, 120.98],
    ["Poland", "Europe/Warsaw", 52.23, 21.01],
    ["Portugal", "Europe/Lisbon", 38.72, -9.14],
    ["Qatar", "Asia/Qatar", 25.29, 51.53],
    ["Romania", "Europe/Bucharest", 44.43, 26.1],
    ["Russia – Moscow", "Europe/Moscow", 55.76, 37.62],
    ["Russia – Vladivostok", "Asia/Vladivostok", 43.12, 131.89],
    ["Saudi Arabia", "Asia/Riyadh", 24.71, 46.68],
    ["Serbia", "Europe/Belgrade", 44.79, 20.45],
    ["Singapore", "Asia/Singapore", 1.35, 103.82],
    ["Slovakia", "Europe/Bratislava", 48.15, 17.11],
    ["Slovenia", "Europe/Ljubljana", 46.06, 14.51],
    ["South Africa", "Africa/Johannesburg", -26.2, 28.05],
    ["South Korea", "Asia/Seoul", 37.57, 126.98],
    ["Spain", "Europe/Madrid", 40.42, -3.7],
    ["Sri Lanka", "Asia/Colombo", 6.93, 79.86],
    ["Sweden", "Europe/Stockholm", 59.33, 18.07],
    ["Switzerland", "Europe/Zurich", 47.38, 8.54],
    ["Taiwan", "Asia/Taipei", 25.03, 121.57],
    ["Tanzania", "Africa/Dar_es_Salaam", -6.79, 39.21],
    ["Thailand", "Asia/Bangkok", 13.76, 100.5],
    ["Tunisia", "Africa/Tunis", 36.81, 10.18],
    ["Türkiye", "Europe/Istanbul", 41.01, 28.98],
    ["Uganda", "Africa/Kampala", 0.35, 32.58],
    ["Ukraine", "Europe/Kyiv", 50.45, 30.52],
    ["United Arab Emirates", "Asia/Dubai", 25.2, 55.27],
    ["United Kingdom", "Europe/London", 51.51, -0.13],
    ["United States – New York", "America/New_York", 40.71, -74.01],
    ["United States – Chicago", "America/Chicago", 41.88, -87.63],
    ["United States – Denver", "America/Denver", 39.74, -104.99],
    ["United States – Los Angeles", "America/Los_Angeles", 34.05, -118.24],
    ["United States – Honolulu", "Pacific/Honolulu", 21.31, -157.86],
    ["Uruguay", "America/Montevideo", -34.9, -56.16],
    ["Uzbekistan", "Asia/Tashkent", 41.3, 69.24],
    ["Venezuela", "America/Caracas", 10.48, -66.9],
    ["Vietnam", "Asia/Ho_Chi_Minh", 10.82, 106.63],
    ["Zimbabwe", "Africa/Harare", -17.83, 31.05],
]

const CUSTOM = "Custom (enter manually)"
const ZONE_OPTIONS = [...ZONES.map((z) => z[0]), CUSTOM]

// Open-Meteo WMO weather codes -> label + emoji
function describeWeather(code: number): [string, string] {
    if (code === 0) return ["Clear", "☀️"]
    if (code <= 2) return ["Partly cloudy", "⛅"]
    if (code === 3) return ["Cloudy", "☁️"]
    if (code === 45 || code === 48) return ["Fog", "🌫️"]
    if (code >= 51 && code <= 57) return ["Drizzle", "🌦️"]
    if (code >= 61 && code <= 67) return ["Rain", "🌧️"]
    if (code >= 71 && code <= 77) return ["Snow", "❄️"]
    if (code >= 80 && code <= 82) return ["Showers", "🌧️"]
    if (code === 85 || code === 86) return ["Snow showers", "🌨️"]
    if (code >= 95) return ["Thunderstorm", "⛈️"]
    return ["—", ""]
}

function isValidTimeZone(tz: string) {
    try {
        new Intl.DateTimeFormat("en-US", { timeZone: tz })
        return true
    } catch {
        return false
    }
}

interface Props {
    location: string
    showLocation: boolean
    zone: string
    customTimeZone: string
    customLat: number
    customLon: number
    format: "12h" | "24h"
    showSeconds: boolean
    showWeather: boolean
    weatherUnit: "C" | "F"
    weatherStyle: "text" | "emoji" | "both"
    separator: string
    tabular: boolean
    color: string
    font: React.CSSProperties
    style?: React.CSSProperties
}

export default function LocalTimeWeather(props: Props) {
    const {
        location,
        showLocation,
        zone,
        customTimeZone,
        customLat,
        customLon,
        format,
        showSeconds,
        showWeather,
        weatherUnit,
        weatherStyle,
        separator,
        tabular,
        color,
        font,
        style,
    } = props

    // Resolve timezone + coordinates from the selected country
    let timeZone = "UTC"
    let lat = 0
    let lon = 0
    if (zone === CUSTOM) {
        timeZone = isValidTimeZone(customTimeZone) ? customTimeZone : "UTC"
        lat = customLat
        lon = customLon
    } else {
        const found = ZONES.find((z) => z[0] === zone) || ZONES[0]
        timeZone = found[1]
        lat = found[2]
        lon = found[3]
    }

    // null until mounted -> avoids server/client hydration mismatch
    const [now, setNow] = useState<Date | null>(null)
    useEffect(() => {
        setNow(new Date())
        const id = setInterval(() => setNow(new Date()), 1000)
        return () => clearInterval(id)
    }, [])

    // Weather (refreshes every 10 min)
    const [weather, setWeather] = useState<{
        temp: number
        code: number
    } | null>(null)

    useEffect(() => {
        if (!showWeather) {
            setWeather(null)
            return
        }
        const controller = new AbortController()

        async function load() {
            try {
                const unit =
                    weatherUnit === "F" ? "&temperature_unit=fahrenheit" : ""
                const res = await fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code${unit}`,
                    { signal: controller.signal }
                )
                const json = await res.json()
                setWeather({
                    temp: Math.round(json.current.temperature_2m),
                    code: json.current.weather_code,
                })
            } catch {
                /* ignore network errors / aborts */
            }
        }

        load()
        const id = setInterval(load, 10 * 60 * 1000)
        return () => {
            controller.abort()
            clearInterval(id)
        }
    }, [showWeather, lat, lon, weatherUnit])

    // Build the text parts
    const parts: string[] = []

    if (now) {
        const timeText = new Intl.DateTimeFormat("en-US", {
            timeZone,
            hour: format === "12h" ? "numeric" : "2-digit",
            minute: "2-digit",
            second: showSeconds ? "2-digit" : undefined,
            hourCycle: format === "12h" ? "h12" : "h23",
        })
            .format(now)
            .toUpperCase()
        parts.push(timeText)
    }

    if (showLocation && location.trim()) parts.push(location.trim())

    if (showWeather && weather) {
        const [label, emoji] = describeWeather(weather.code)
        const temp = `${weather.temp}°${weatherUnit}`
        const text =
            weatherStyle === "emoji"
                ? `${emoji} ${temp}`
                : weatherStyle === "both"
                  ? `${emoji} ${label} ${temp}`
                  : `${label} ${temp}`
        parts.push(text.trim())
    }

    return (
        <div
            style={{
                width: "100%",
                margin: 0,
                color,
                whiteSpace: "pre-wrap",
                fontVariantNumeric: tabular ? "tabular-nums" : "normal",
                ...font, // font family, weight, size, line height, letter spacing, align
                ...style,
            }}
        >
            {parts.join(separator)}
        </div>
    )
}

LocalTimeWeather.defaultProps = {
    location: "South Jakarta",
    showLocation: true,
    zone: "Indonesia – Jakarta (WIB)",
    customTimeZone: "Asia/Jakarta",
    customLat: -6.21,
    customLon: 106.85,
    format: "12h",
    showSeconds: false,
    showWeather: false,
    weatherUnit: "C",
    weatherStyle: "text",
    separator: ", ",
    tabular: true,
    color: "#999999",
    font: { fontSize: "16px", lineHeight: "1em" },
}

addPropertyControls(LocalTimeWeather, {
    location: {
        type: ControlType.String,
        title: "Location",
        placeholder: "South Jakarta",
    },
    showLocation: {
        type: ControlType.Boolean,
        title: "Show Place",
        defaultValue: true,
    },
    zone: {
        type: ControlType.Enum,
        title: "Country",
        options: ZONE_OPTIONS,
        optionTitles: ZONE_OPTIONS,
        defaultValue: "Indonesia – Jakarta (WIB)",
    },
    customTimeZone: {
        type: ControlType.String,
        title: "IANA Zone",
        placeholder: "Asia/Jakarta",
        hidden: (p) => p.zone !== CUSTOM,
    },
    customLat: {
        type: ControlType.Number,
        title: "Latitude",
        min: -90,
        max: 90,
        step: 0.01,
        hidden: (p) => p.zone !== CUSTOM,
    },
    customLon: {
        type: ControlType.Number,
        title: "Longitude",
        min: -180,
        max: 180,
        step: 0.01,
        hidden: (p) => p.zone !== CUSTOM,
    },
    format: {
        type: ControlType.Enum,
        title: "Format",
        options: ["12h", "24h"],
        optionTitles: ["12h", "24h"],
        displaySegmentedControl: true,
        defaultValue: "12h",
    },
    showSeconds: {
        type: ControlType.Boolean,
        title: "Seconds",
        enabledTitle: "Show",
        disabledTitle: "Hide",
        defaultValue: false,
    },
    tabular: {
        type: ControlType.Boolean,
        title: "Tabular",
        enabledTitle: "Yes",
        disabledTitle: "No",
        defaultValue: true,
    },
    showWeather: {
        type: ControlType.Boolean,
        title: "Weather",
        enabledTitle: "Show",
        disabledTitle: "Hide",
        defaultValue: false,
    },
    weatherUnit: {
        type: ControlType.Enum,
        title: "Unit",
        options: ["C", "F"],
        optionTitles: ["°C", "°F"],
        displaySegmentedControl: true,
        defaultValue: "C",
        hidden: (p) => !p.showWeather,
    },
    weatherStyle: {
        type: ControlType.Enum,
        title: "Weather As",
        options: ["text", "emoji", "both"],
        optionTitles: ["Text", "Emoji", "Both"],
        displaySegmentedControl: true,
        defaultValue: "text",
        hidden: (p) => !p.showWeather,
    },
    separator: {
        type: ControlType.String,
        title: "Separator",
        defaultValue: ", ",
    },
    // Native Framer font picker: lists every font available in your project
    // (Google/Fontshare/Framer fonts + anything you uploaded). No import needed.
    font: {
        type: ControlType.Font,
        title: "Font",
        controls: "extended", // adds Weight, Size, Line, Align, Letter, OpenType, Variable
        displayTextAlignment: true,
        displayFontSize: true,
        defaultFontType: "sans-serif",
        defaultFontSize: "16px",
    },
    color: {
        type: ControlType.Color,
        title: "Color",
        defaultValue: "#999999",
    },
})
