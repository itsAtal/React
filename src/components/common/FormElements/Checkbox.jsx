import { useState } from "react"

export default function Checkbox({ value, checked }) {
    const [checkboxToggle, setChecked] = useState(false)
    return (
        <div x-data="{ checkboxToggle: false }">
            <label htmlFor="checkboxLabelOne"
                className="flex cursor-pointer items-center text-sm font-medium text-gray-700 select-none dark:text-gray-400">
                <div className="relative">
                    <input
                        type="checkbox"
                        id="checkboxLabelOne"
                        className="sr-only"
                        onChange={() => !checkboxToggle}
                    />
                    <div className={`hover:border-brand-500 dark:hover:border-brand-500 mr-3 flex h-5 w-5 items-center justify-center rounded-md border-[1.25px] ${checkboxToggle} ? 'border-brand-500 bg-brand-500' : 'bg-transparent border-gray-300 dark:border-gray-700'`}
                    >
                        <span className={`${checkboxToggle} ? '' : 'opacity-0'`}>
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M11.6666 3.5L5.24992 9.91667L2.33325 7"
                                    stroke="white"
                                    strokeWidth="1.94437"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </span>
                    </div>
                </div >
                {value}
            </label >
        </div >
    )
}