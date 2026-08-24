import { useState } from "react"
import { InputBox } from "./components"
import useCurrencyInfo from "./hooks/useCurrencyInfo"

function App() {

    const [amount, setAmount] = useState(1)

    const [from, setFrom] = useState("usd")

    const [to, setTo] = useState("inr")

    const [convertedAmount, setConvertedAmount] = useState(0)

    const [errorMessage, setErrorMessage] = useState("")


    // Get currency data
    const {
        data: currencyInfo,
        loading,
        error
    } = useCurrencyInfo(from)


    // Get currency list
    const options = Object.keys(currencyInfo)


    // Convert currency
    const convert = () => {

        if (!amount || amount <= 0) {
            setErrorMessage("Please enter a valid amount.")
            setConvertedAmount(0)
            return
        }

        if (!currencyInfo[to]) {
            setErrorMessage("Exchange rate is not available.")
            return
        }

        const result = amount * currencyInfo[to]

        setConvertedAmount(Number(result.toFixed(2)))

        setErrorMessage("")
    }


    // Swap currencies
    const swap = () => {

        setFrom(to)

        setTo(from)

        setAmount(convertedAmount)

        setConvertedAmount(amount)

        setErrorMessage("")
    }


    // Set amount
    const handleAmountChange = (value) => {

        if (value < 0) return

        setAmount(value)

        setErrorMessage("")
    }


    return (

        <main
            className="min-h-screen w-full flex items-center justify-center
            bg-cover bg-center bg-no-repeat
            px-4 py-8 sm:px-6 lg:px-8"
            style={{
                backgroundImage:
                    `url("https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1600")`
            }}
        >

            {/* Background overlay */}

            <div className="absolute inset-0 bg-black/35"></div>


            {/* Main Card */}

            <div
                className="
                relative z-10
                w-full
                max-w-lg
                rounded-3xl
                border border-white/30
                bg-white/20
                backdrop-blur-xl
                shadow-2xl
                p-4
                sm:p-6
                md:p-8
                transition-all
                duration-300
                hover:shadow-blue-500/20
                "
            >

                {/* Header */}

                <div className="text-center mb-6">

                    <div
                        className="
                        mx-auto mb-3
                        flex h-14 w-14
                        items-center justify-center
                        rounded-2xl
                        bg-blue-600
                        text-2xl
                        shadow-lg
                        "
                    >
                        💱
                    </div>

                    <h1
                        className="
                        text-2xl
                        sm:text-3xl
                        font-bold
                        text-white
                        "
                    >
                        Currency Converter
                    </h1>

                    <p className="mt-2 text-sm text-white/70">
                        Convert currencies quickly and easily
                    </p>

                </div>


                {/* Error */}

                {(error || errorMessage) && (

                    <div
                        className="
                        mb-4
                        rounded-xl
                        border border-red-400/30
                        bg-red-500/20
                        px-4 py-3
                        text-sm
                        text-red-100
                        "
                    >
                        {errorMessage || "Unable to load currency data. Please try again."}
                    </div>

                )}


                <form
                    onSubmit={(e) => {
                        e.preventDefault()
                        convert()
                    }}
                >


                    {/* FROM */}

                    <div className="mb-3">

                        <InputBox
                            label="From"
                            amount={amount}
                            currencyOptions={options}
                            selectCurrency={from}
                            onAmountChange={handleAmountChange}
                            onCurrencyChange={(currency) => {
                                setFrom(currency)
                                setConvertedAmount(0)
                            }}
                        />

                    </div>


                    {/* SWAP BUTTON */}

                    <div className="relative h-2">

                        <button
                            type="button"
                            onClick={swap}
                            disabled={!options.length}
                            className="
                            absolute
                            left-1/2
                            top-1/2
                            -translate-x-1/2
                            -translate-y-1/2
                            z-20
                            flex
                            items-center
                            justify-center
                            h-11
                            w-11
                            rounded-xl
                            border-4
                            border-white/80
                            bg-blue-600
                            text-white
                            shadow-lg
                            transition-all
                            duration-200
                            hover:bg-blue-700
                            hover:scale-110
                            active:scale-95
                            disabled:opacity-50
                            disabled:cursor-not-allowed
                            "
                            title="Swap currencies"
                        >
                            ⇅
                        </button>

                    </div>


                    {/* TO */}

                    <div className="mt-3 mb-5">

                        <InputBox
                            label="To"
                            amount={convertedAmount}
                            currencyOptions={options}
                            selectCurrency={to}
                            onCurrencyChange={(currency) => {
                                setTo(currency)
                                setConvertedAmount(0)
                            }}
                            amountDisable
                        />

                    </div>


                    {/* CONVERT BUTTON */}

                    <button
                        type="submit"
                        disabled={loading || !options.length}
                        className="
                        w-full
                        rounded-xl
                        bg-blue-600
                        px-5
                        py-3.5
                        text-base
                        sm:text-lg
                        font-semibold
                        text-white
                        shadow-lg
                        transition-all
                        duration-200
                        hover:bg-blue-700
                        hover:-translate-y-0.5
                        active:translate-y-0
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                        "
                    >

                        {loading
                            ? "Loading currencies..."
                            : `Convert ${from.toUpperCase()} → ${to.toUpperCase()}`}

                    </button>


                    {/* RESULT */}

                    {convertedAmount > 0 && !loading && (

                        <div
                            className="
                            mt-5
                            rounded-xl
                            border border-white/20
                            bg-black/20
                            p-4
                            text-center
                            animate-pulse
                            "
                        >

                            <p className="text-xs text-white/60">
                                Converted Amount
                            </p>

                            <p
                                className="
                                mt-1
                                text-2xl
                                sm:text-3xl
                                font-bold
                                text-white
                                "
                            >
                                {convertedAmount.toLocaleString()} {to.toUpperCase()}
                            </p>

                        </div>

                    )}


                    {/* QUICK CURRENCIES */}

                    {options.length > 0 && (

                        <div className="mt-6">

                            <p className="mb-3 text-sm font-medium text-white/70">
                                Quick select
                            </p>

                            <div className="flex flex-wrap gap-2">

                                {["usd", "inr", "eur", "gbp", "jpy", "aud"].map(
                                    (currency) => {

                                        if (!options.includes(currency)) {
                                            return null
                                        }

                                        return (
                                            <button
                                                key={currency}
                                                type="button"
                                                onClick={() => setTo(currency)}
                                                className="
                                                rounded-lg
                                                border border-white/20
                                                bg-white/10
                                                px-3 py-2
                                                text-xs
                                                sm:text-sm
                                                font-medium
                                                text-white
                                                transition
                                                hover:bg-blue-600
                                                hover:border-blue-400
                                                active:scale-95
                                                "
                                            >
                                                {currency.toUpperCase()}
                                            </button>
                                        )
                                    }
                                )}

                            </div>

                        </div>

                    )}


                </form>

            </div>

        </main>
    )
}

export default App