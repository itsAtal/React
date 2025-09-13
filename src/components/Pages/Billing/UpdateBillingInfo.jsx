import React, { useState } from 'react';

const UpdateBillingInfo = ({ isModalOpen, setIsModalOpen }) => {

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleOutsideClick = (e) => {
        if (e.target.classList.contains('modal-close-btn')) {
            setIsModalOpen(false);
        }
    };

    return (
        <div
            className={`modal fixed inset-0 z-[99999] flex items-center justify-center overflow-y-auto p-5 ${!isModalOpen ? 'hidden' : ''}`}
            onClick={handleOutsideClick}>
            <div className="modal-close-btn fixed inset-0 h-full w-full bg-gray-400/50 backdrop-blur-[32px]" />
            <div className="relative w-full max-w-[558px] rounded-3xl bg-white p-6 lg:p-10 dark:bg-gray-900">
                {/* Close Button */}
                <button
                    onClick={handleCloseModal}
                    className="absolute top-3 right-3 z-[999] flex h-9.5 w-9.5 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-colors hover:bg-gray-200 hover:text-gray-700 sm:top-6 sm:right-6 sm:h-11 sm:w-11 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"
                >
                    <svg
                        className="fill-current"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M6.04289 16.5413C5.65237 16.9318 5.65237 17.565 6.04289 17.9555C6.43342 18.346 7.06658 18.346 7.45711 17.9555L11.9987 13.4139L16.5408 17.956C16.9313 18.3466 17.5645 18.3466 17.955 17.956C18.3455 17.5655 18.3455 16.9323 17.955 16.5418L13.4129 11.9997L17.955 7.4576C18.3455 7.06707 18.3455 6.43391 17.955 6.04338C17.5645 5.65286 16.9313 5.65286 16.5408 6.04338L11.9987 10.5855L7.45711 6.0439C7.06658 5.65338 6.43342 5.65338 6.04289 6.0439C5.65237 6.43442 5.65237 7.06759 6.04289 7.45811L10.5845 11.9997L6.04289 16.5413Z"
                            fill=""
                        />
                    </svg>
                </button>

                <div>
                    <h4 className="text-title-xs mb-1 font-semibold text-gray-800 dark:text-white/90">
                        New integration
                    </h4>
                    <p className="mb-7 text-sm leading-6 text-gray-500 dark:text-gray-400">
                        Set up an integration and add a brief explanation for the team.
                    </p>

                    <div className="custom-scrollbar h-[490px] overflow-y-auto sm:h-auto">
                        <form action="#">
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                        First Name
                                    </label>
                                    <input
                                        type="text"
                                        value="Mushafrof"
                                        className="dark:bg-dark-900 shadow-theme-xs focus:border-[#5179fa] focus:ring0 dark:focus:border-[#5179fa] h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden  dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                        Last Name
                                    </label>
                                    <input
                                        type="text"
                                        value="Chowdhury"
                                        className="dark:bg-dark-900 shadow-theme-xs focus:border-[#5179fa] focus:ring-0 dark:focus:border-[#5179fa] h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                    />
                                </div>
                                <div className="sm:col-span-full">
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                        Street
                                    </label>
                                    <input
                                        type="text"
                                        value="800 E Elcamino Real, suite #400"
                                        className="dark:bg-dark-900 shadow-theme-xs focus:border-[#5179fa] focus:ring-[#5179fa] dark:focus:border-[#5179fa] h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                    />
                                </div>
                                <div className="sm:col-span-1">
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                        Country
                                    </label>
                                    <select
                                        className="dark:bg-dark-900 shadow-theme-xs focus:border-[#5179fa] focus:ring-[#5179fa] dark:focus:border-[#5179fa] h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                    >
                                        <option value="" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                            Select Option
                                        </option>
                                        <option value="USA" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                            USA
                                        </option>
                                        <option value="UK" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                            UK
                                        </option>
                                        <option value="BD" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                            BD
                                        </option>
                                        <option value="EU" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                            EU
                                        </option>
                                        <option value="ID" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                            ID
                                        </option>
                                    </select>
                                    <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                                        <svg
                                            className="stroke-current"
                                            width="20"
                                            height="20"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
                                                stroke=""
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            ></path>
                                        </svg>
                                    </span>
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                        Zip/Postal code
                                    </label>
                                    <input
                                        type="text"
                                        value="19029"
                                        className="dark:bg-dark-900 shadow-theme-xs focus:border-[#5179fa] focus:ring-[#5179fa] dark:focus:border-[#5179fa] h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                    />
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                        VAT Number
                                    </label>
                                    <input
                                        type="text"
                                        value="DE4920348"
                                        className="dark:bg-dark-900 shadow-theme-xs focus:border-[#5179fa] focus:ring-[#5179fa] dark:focus:border-[#5179fa] h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                    />
                                </div>
                            </div>

                            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                                Click “Update Info” to update your billing information.
                            </p>
                        </form>
                    </div>
                    <div className="mt-8 flex items-center justify-end gap-3">
                        <button
                            onClick={handleCloseModal}
                            type="button"
                            className="shadow-theme-xs flex justify-center rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                        >
                            Close
                        </button>
                        <button
                            type="submit"
                            className="bg-[#5179fa] shadow-theme-xs hover:bg-[#5179fa] flex justify-center rounded-lg px-4 py-3 text-sm font-medium text-white"
                        >
                            Update Info
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UpdateBillingInfo;
