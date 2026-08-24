import { useId } from "react"

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
}) {

    const amountInputId = useId()


    return (

        <div
            className="
            w-full
            rounded-2xl
            bg-white
            p-4
            shadow-lg
            transition-all
            duration-200
            focus-within:ring-2
            focus-within:ring-blue-500
            "
        >

            <div
                className="
                flex
                flex-col
                gap-4
                sm:flex-row
                sm:items-end
                sm:justify-between
                "
            >

                {/* Amount */}

                <div className="w-full sm:w-1/2">

                    <label
                        htmlFor={amountInputId}
                        className="
                        mb-2
                        block
                        text-xs
                        font-semibold
                        uppercase
                        tracking-wide
                        text-gray-400
                        "
                    >
                        {label}
                    </label>


                    <input
                        id={amountInputId}
                        type="number"
                        min="0"
                        step="any"
                        placeholder="Enter amount"
                        value={amount}
                        disabled={amountDisable}
                        onChange={(e) => {

                            const value = e.target.value

                            onAmountChange &&
                                onAmountChange(
                                    value === ""
                                        ? 0
                                        : Number(value)
                                )
                        }}
                        className="
                        w-full
                        bg-transparent
                        text-xl
                        sm:text-2xl
                        font-semibold
                        text-gray-800
                        outline-none
                        placeholder:text-gray-300
                        disabled:cursor-not-allowed
                        disabled:text-gray-400
                        "
                    />

                </div>


                {/* Currency */}

                <div className="w-full sm:w-40">

                    <label
                        className="
                        mb-2
                        block
                        text-xs
                        font-semibold
                        uppercase
                        tracking-wide
                        text-gray-400
                        "
                    >
                        Currency
                    </label>


                    <select
                        value={selectCurrency}
                        disabled={
                            currencyDisable ||
                            currencyOptions.length === 0
                        }
                        onChange={(e) => {

                            onCurrencyChange &&
                                onCurrencyChange(e.target.value)
                        }}
                        className="
                        w-full
                        cursor-pointer
                        rounded-xl
                        bg-gray-100
                        px-3
                        py-3
                        text-sm
                        font-bold
                        uppercase
                        text-gray-700
                        outline-none
                        transition
                        hover:bg-gray-200
                        focus:ring-2
                        focus:ring-blue-500
                        disabled:cursor-not-allowed
                        disabled:opacity-50
                        "
                    >

                        {currencyOptions.length === 0 ? (

                            <option value="">
                                Loading...
                            </option>

                        ) : (

                            currencyOptions.map((currency) => (

                                <option
                                    key={currency}
                                    value={currency}
                                >
                                    {currency.toUpperCase()}
                                </option>

                            ))

                        )}

                    </select>

                </div>

            </div>

        </div>
    )
}

export default InputBox