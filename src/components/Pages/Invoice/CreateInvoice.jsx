import { useEffect } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

const CreateInvoice = () => {
    useEffect(() => {
        flatpickr(".datepickerTwo", {
            static: true,
            monthSelectorType: "static",
            dateFormat: "M j, Y",
            prevArrow:
                '<svg className="stroke-current" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15.25 6L9 12.25L15.25 18.5" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>',
            nextArrow:
                '<svg className="stroke-current" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.75 19L15 12.75L8.75 6.5" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>',
            onReady: (selectedDates, dateStr, instance) => {
                if (dateStr) {
                    instance.element.value = dateStr.replace("to", "-");
                }

                const customClass = instance.element.getAttribute("class");
                console.log(customClass);

                if (customClass) {
                    customClass.split(" ").forEach(className => {
                        instance.calendarContainer.classList.add(className);
                    });
                }
            },

            onChange: (selectedDates, dateStr, instance) => {
                instance.element.value = dateStr.replace("to", "-");
            },
        });
    }, []);

    return (
        <>
            <main>
                <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
                    {/* <!-- Breadcrumb Start --> */}
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90 mb-5">Create Invoice</h2>
                    {/* <!-- Breadcrumb End --> */}

                    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                        <div id="create-invoice" className="">
                            <div className="rounded-2xl border-b border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-red/[0.03] xs:px-6">
                                <div>
                                    <h2 className="text-xl font-medium text-gray-800 dark:text-white/90">
                                        Create Invoice
                                    </h2>
                                </div>
                                <div className="border-b border-gray-200 p-4 sm:p-8 dark:border-gray-800">
                                    <form className="space-y-6">
                                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                            <div>
                                                <label htmlFor="invoice-number" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Invoice Number</label>
                                                <input type="text" id="invoice-number" className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" placeholder="WP-3434434" />
                                            </div>
                                            <div>
                                                <label htmlFor="customer-name" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Customer Name</label>
                                                <input type="text" id="customer-name" className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" placeholder="Jhon Deniyal" />
                                            </div>
                                            <div className="col-span-full">
                                                <label htmlFor="customer-address" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">Customer Address</label>
                                                <input type="text" id="customer-address" className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" placeholder="Enter customer address" />
                                            </div>
                                            <div>
                                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                                    Payment Condition
                                                </label>
                                                <div x-data="{ isOptionSelected: false }" className="relative z-20 bg-transparent">
                                                    <select className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                                    // :className="isOptionSelected &amp;&amp; 'text-gray-800 dark:text-white/90'" @change="isOptionSelected = true"
                                                    >
                                                        <option value="" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Select Payment Condition
                                                        </option>
                                                        <option value="net-7" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Net 7 Days
                                                        </option>
                                                        <option value="net-15" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Net 15 Days
                                                        </option>
                                                        <option value="net-30" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Net 30 Days
                                                        </option>
                                                        <option value="net-60" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Net 60 Days
                                                        </option>
                                                        <option value="net-90" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Net 90 Days
                                                        </option>
                                                        <option value="due-on-receipt" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Due on Receipt
                                                        </option>
                                                        <option value="cash-on-delivery" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Cash on Delivery (COD)
                                                        </option>
                                                    </select>
                                                    <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700 dark:text-gray-400">
                                                        <svg className="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                                        </svg>
                                                    </span>
                                                </div>
                                            </div>
                                            <div>
                                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                                    Currency
                                                </label>
                                                <div x-data="{ isOptionSelected: false }" className="relative z-20 bg-transparent">
                                                    <select className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                                    // :className="isOptionSelected &amp;&amp; 'text-gray-800 dark:text-white/90'" @change="isOptionSelected = true"
                                                    >
                                                        <option value="" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Select Currency
                                                        </option>
                                                        <option value="usd" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            United States Dollar (USD)
                                                        </option>
                                                        <option value="eur" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Euro (EUR)
                                                        </option>
                                                        <option value="gbp" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            British Pound (GBP)
                                                        </option>
                                                        <option value="jpy" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Japanese Yen (JPY)
                                                        </option>
                                                        <option value="cad" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Canadian Dollar (CAD)
                                                        </option>
                                                        <option value="aud" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Australian Dollar (AUD)
                                                        </option>
                                                        <option value="chf" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Swiss Franc (CHF)
                                                        </option>
                                                        <option value="cny" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Chinese Yuan (CNY)
                                                        </option>
                                                        <option value="inr" className="text-gray-700 dark:bg-gray-900 dark:text-gray-400">
                                                            Indian Rupee (INR)
                                                        </option>
                                                    </select>
                                                    <span className="pointer-events-none absolute top-1/2 right-4 z-30 -translate-y-1/2 text-gray-700 dark:text-gray-400">
                                                        <svg className="stroke-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                                        </svg>
                                                    </span>
                                                </div>
                                            </div>
                                            <div>
                                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                                    Issue Date
                                                </label>

                                                <div className="relative">
                                                    <input
                                                        className="datepickerTwo dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 pl-4 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 flatpickr-input"
                                                        placeholder="Select dates"
                                                        aria-label="Select a date range"
                                                    />
                                                    <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                                                        <svg
                                                            className="fill-current"
                                                            width="20"
                                                            height="20"
                                                            viewBox="0 0 20 20"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                fillRule="evenodd"
                                                                clipRule="evenodd"
                                                                d="M6.66659 1.5415C7.0808 1.5415 7.41658 1.87729 7.41658 2.2915V2.99984H12.5833V2.2915C12.5833 1.87729 12.919 1.5415 13.3333 1.5415C13.7475 1.5415 14.0833 1.87729 14.0833 2.2915V2.99984L15.4166 2.99984C16.5212 2.99984 17.4166 3.89527 17.4166 4.99984V7.49984V15.8332C17.4166 16.9377 16.5212 17.8332 15.4166 17.8332H4.58325C3.47868 17.8332 2.58325 16.9377 2.58325 15.8332V7.49984V4.99984C2.58325 3.89527 3.47868 2.99984 4.58325 2.99984L5.91659 2.99984V2.2915C5.91659 1.87729 6.25237 1.5415 6.66659 1.5415ZM6.66659 4.49984H4.58325C4.30711 4.49984 4.08325 4.7237 4.08325 4.99984V6.74984H15.9166V4.99984C15.9166 4.7237 15.6927 4.49984 15.4166 4.49984H13.3333H6.66659ZM15.9166 8.24984H4.08325V15.8332C4.08325 16.1093 4.30711 16.3332 4.58325 16.3332H15.4166C15.6927 16.3332 15.9166 16.1093 15.9166 15.8332V8.24984Z"
                                                            />
                                                        </svg>
                                                    </span>
                                                </div>


                                            </div>
                                            <div>
                                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                                    Due Date
                                                </label>

                                                <div className="relative">
                                                    <div className="flatpickr-wrapper">
                                                        <input type="text" placeholder="Select date" className="dark:bg-dark-900 datepickerTwo shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent bg-none px-4 py-2.5 pr-11 pl-4 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 flatpickr-input" readOnly="readonly" />
                                                        <div className="flatpickr-calendar animate static null" tabIndex="-1">
                                                            <div className="flatpickr-months">
                                                                <span className="flatpickr-prev-month">
                                                                    <svg className="stroke-current" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path d="M15.25 6L9 12.25L15.25 18.5" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                                                    </svg>
                                                                </span>
                                                                <div className="flatpickr-month">
                                                                    <div className="flatpickr-current-month">
                                                                        <span className="cur-month">September </span>
                                                                        <div className="numInputWrapper">
                                                                            <input className="numInput cur-year" type="number" tabIndex="-1" aria-label="Year" />
                                                                            <span className="arrowUp"></span>
                                                                            <span className="arrowDown"></span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <span className="flatpickr-next-month">
                                                                    <svg className="stroke-current" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path d="M8.75 19L15 12.75L8.75 6.5" stroke="" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                                                    </svg>
                                                                </span>
                                                            </div>
                                                            <div className="flatpickr-innerContainer">
                                                                <div className="flatpickr-rContainer">
                                                                    <div className="flatpickr-weekdays">
                                                                        <div className="flatpickr-weekdaycontainer">
                                                                            <span className="flatpickr-weekday">Sun</span>
                                                                            <span className="flatpickr-weekday">Mon</span>
                                                                            <span className="flatpickr-weekday">Tue</span>
                                                                            <span className="flatpickr-weekday">Wed</span>
                                                                            <span className="flatpickr-weekday">Thu</span>
                                                                            <span className="flatpickr-weekday">Fri</span>
                                                                            <span className="flatpickr-weekday">Sat</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className="flatpickr-days" tabIndex="-1">
                                                                        <div className="dayContainer">
                                                                            <span className="flatpickr-day prevMonthDay" aria-label="August 31, 2025" tabIndex="-1">31</span>
                                                                            <span className="flatpickr-day" aria-label="September 1, 2025" tabIndex="-1">1</span>
                                                                            <span className="flatpickr-day" aria-label="September 2, 2025" tabIndex="-1">2</span>
                                                                            <span className="flatpickr-day" aria-label="September 3, 2025" tabIndex="-1">3</span>
                                                                            <span className="flatpickr-day" aria-label="September 4, 2025" tabIndex="-1">4</span>
                                                                            <span className="flatpickr-day" aria-label="September 5, 2025" tabIndex="-1">5</span>
                                                                            <span className="flatpickr-day" aria-label="September 6, 2025" tabIndex="-1">6</span>
                                                                            <span className="flatpickr-day" aria-label="September 7, 2025" tabIndex="-1">7</span>
                                                                            <span className="flatpickr-day" aria-label="September 8, 2025" tabIndex="-1">8</span>
                                                                            <span className="flatpickr-day" aria-label="September 9, 2025" tabIndex="-1">9</span>
                                                                            <span className="flatpickr-day" aria-label="September 10, 2025" tabIndex="-1">10</span>
                                                                            <span className="flatpickr-day" aria-label="September 11, 2025" tabIndex="-1">11</span>
                                                                            <span className="flatpickr-day" aria-label="September 12, 2025" tabIndex="-1">12</span>
                                                                            <span className="flatpickr-day" aria-label="September 13, 2025" tabIndex="-1">13</span>
                                                                            <span className="flatpickr-day" aria-label="September 14, 2025" tabIndex="-1">14</span>
                                                                            <span className="flatpickr-day" aria-label="September 15, 2025" tabIndex="-1">15</span>
                                                                            <span className="flatpickr-day today" aria-label="September 16, 2025" aria-current="date" tabIndex="-1">16</span>
                                                                            <span className="flatpickr-day" aria-label="September 17, 2025" tabIndex="-1">17</span>
                                                                            <span className="flatpickr-day" aria-label="September 18, 2025" tabIndex="-1">18</span>
                                                                            <span className="flatpickr-day" aria-label="September 19, 2025" tabIndex="-1">19</span>
                                                                            <span className="flatpickr-day" aria-label="September 20, 2025" tabIndex="-1">20</span>
                                                                            <span className="flatpickr-day" aria-label="September 21, 2025" tabIndex="-1">21</span>
                                                                            <span className="flatpickr-day" aria-label="September 22, 2025" tabIndex="-1">22</span>
                                                                            <span className="flatpickr-day" aria-label="September 23, 2025" tabIndex="-1">23</span>
                                                                            <span className="flatpickr-day" aria-label="September 24, 2025" tabIndex="-1">24</span>
                                                                            <span className="flatpickr-day" aria-label="September 25, 2025" tabIndex="-1">25</span>
                                                                            <span className="flatpickr-day" aria-label="September 26, 2025" tabIndex="-1">26</span>
                                                                            <span className="flatpickr-day" aria-label="September 27, 2025" tabIndex="-1">27</span>
                                                                            <span className="flatpickr-day" aria-label="September 28, 2025" tabIndex="-1">28</span>
                                                                            <span className="flatpickr-day" aria-label="September 29, 2025" tabIndex="-1">29</span>
                                                                            <span className="flatpickr-day" aria-label="September 30, 2025" tabIndex="-1">30</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 1, 2025" tabIndex="-1">1</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 2, 2025" tabIndex="-1">2</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 3, 2025" tabIndex="-1">3</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 4, 2025" tabIndex="-1">4</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 5, 2025" tabIndex="-1">5</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 6, 2025" tabIndex="-1">6</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 7, 2025" tabIndex="-1">7</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 8, 2025" tabIndex="-1">8</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 9, 2025" tabIndex="-1">9</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 10, 2025" tabIndex="-1">10</span>
                                                                            <span className="flatpickr-day nextMonthDay" aria-label="October 11, 2025" tabIndex="-1">11</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                                                        <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path fillRule="evenodd" clipRule="evenodd" d="M6.66659 1.5415C7.0808 1.5415 7.41658 1.87729 7.41658 2.2915V2.99984H12.5833V2.2915C12.5833 1.87729 12.919 1.5415 13.3333 1.5415C13.7475 1.5415 14.0833 1.87729 14.0833 2.2915V2.99984L15.4166 2.99984C16.5212 2.99984 17.4166 3.89527 17.4166 4.99984V7.49984V15.8332C17.4166 16.9377 16.5212 17.8332 15.4166 17.8332H4.58325C3.47868 17.8332 2.58325 16.9377 2.58325 15.8332V7.49984V4.99984C2.58325 3.89527 3.47868 2.99984 4.58325 2.99984L5.91659 2.99984V2.2915C5.91659 1.87729 6.25237 1.5415 6.66659 1.5415ZM6.66659 4.49984H4.58325C4.30711 4.49984 4.08325 4.7237 4.08325 4.99984V6.74984H15.9166V4.99984C15.9166 4.7237 15.6927 4.49984 15.4166 4.49984H13.3333H6.66659ZM15.9166 8.24984H4.08325V15.8332C4.08325 16.1093 4.30711 16.3332 4.58325 16.3332H15.4166C15.6927 16.3332 15.9166 16.1093 15.9166 15.8332V8.24984Z" fill=""></path>
                                                        </svg>
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="col-span-full">
                                                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
                                                    Additional Info
                                                </label>
                                                <textarea placeholder="Receipt Info (optional)" type="text" rows="7" className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 w-full resize-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"></textarea>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div >


                </div >
            </main >
        </>
    )
}

export default CreateInvoice