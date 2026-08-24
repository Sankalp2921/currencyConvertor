import { useEffect, useState } from "react"

function useCurrencyInfo(currency) {
    const [data, setData] = useState({})
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)

    useEffect(() => {
        if (!currency) return

        const fetchCurrency = async () => {
            setLoading(true)
            setError(false)

            const urls = [
                `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`,
                `https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`
            ]

            try {
                let response = null

                for (const url of urls) {
                    try {
                        const res = await fetch(url)

                        if (res.ok) {
                            response = await res.json()
                            break
                        }
                    } catch (err) {
                        console.log("Trying fallback API...")
                    }
                }

                if (!response || !response[currency]) {
                    throw new Error("Currency data not available")
                }

                setData(response[currency])

            } catch (err) {
                console.error("Currency API Error:", err)
                setData({})
                setError(true)

            } finally {
                setLoading(false)
            }
        }

        fetchCurrency()

    }, [currency])

    return {
        data,
        loading,
        error
    }
}

export default useCurrencyInfo