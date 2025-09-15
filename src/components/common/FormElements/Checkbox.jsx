import React, { useState } from 'react';

const Checkbox = ({ value, checked }) => {
    const [checkboxToggle, setCheckboxToggle] = useState(false);

    const handleCheckboxChange = () => {
        setCheckboxToggle(!checkboxToggle);
    };

    return (
        <div>
            <label
                htmlFor="checkboxLabelOne"
                className="flex cursor-pointer items-center text-sm font-medium text-gray-700 select-none dark:text-gray-400"
            >
                <div className="relative">
                    <input
                        type="checkbox"
                        id="checkboxLabelOne"
                        className="sr-only"
                        checked={checkboxToggle}
                        onChange={handleCheckboxChange}
                    />
                    <div
                        className={`hover:border-[#5179fa] dark:hover:border-[#5179fa] mr-3 flex h-5 w-5 items-center justify-center rounded-md border-[1.25px] ${checkboxToggle ? 'border- bg-[#5179fa]' : 'bg-transparent border-gray-300 dark:border-gray-700'}`}
                    >
                        <span className={`${checkboxToggle ? '' : 'opacity-0'}`}>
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
                </div>
                {value}
            </label>
        </div>
    );
};

export default Checkbox;
