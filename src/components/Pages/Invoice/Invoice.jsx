import { useState, useRef, useEffect } from "react"

const Invoice = () => {
    const [status, filterStatus] = useState('All Invoices');
    const [showFilter, setShowFilter] = useState(false);
    const filterRef = useRef(null);
    const [selected, setSelected] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 10;
    const itemsPerPage = 10;
    const visiblePages = Array.from({ length: totalPages }, (_, index) => index + 1);
    const [dropdownOpen, setDropdownOpen] = useState(null);
    const isAllSelected = false
    const sortBy = 'name'
    const dropdownRef = useRef(null);
    const [openDropDown, setOpenDropDown] = useState(null);
    const dropdownRefs = useRef({});

    const handleClickOutside = (event) => {
        if (event.target.closest('.dropdown-container') === null) {
            setOpenDropDown(false);
        }
    };

    const handleFilterStatus = (status) => {
        filterStatus(status);
    };

    const invoice = [
        { id: 1, orderId: "#3001", status: "paid", customer: "John Doe", creationDate: "2023-08-15", dueDate: "2023-09-15", total: 100, email: 'jason.smith001@gmail.com' },
        { id: 2, orderId: "#3002", status: "unpaid", customer: "Jane Doe", creationDate: "2023-07-25", dueDate: "2023-08-25", total: 150, email: 'lisa.jones2023@gmail.com' },
        { id: 3, orderId: "#3003", status: "paid", customer: "Sarah Lee", creationDate: "2023-08-18", dueDate: "2023-09-18", total: 200, email: 'mark.brown_94@gmail.com' },
        { id: 4, orderId: "#3004", status: "unpaid", customer: "Chris Evans", creationDate: "2023-07-30", dueDate: "2023-08-30", total: 250, email: 'emily.white09@gmail.com' },
        { id: 5, orderId: "#3005", status: "paid", customer: "Anna Martin", creationDate: "2023-08-12", dueDate: "2023-09-12", total: 300, email: 'david_clark88@gmail.com' },
        { id: 6, orderId: "#3006", status: "unpaid", customer: "Kevin Lee", creationDate: "2023-07-22", dueDate: "2023-08-22", total: 120, email: 'anna.martin77@gmail.com' },
        { id: 7, orderId: "#3007", status: "paid", customer: "Sophia Roberts", creationDate: "2023-08-10", dueDate: "2023-09-10", total: 180, email: 'kevin.lee_56@gmail.com' },
        { id: 8, orderId: "#3008", status: "unpaid", customer: "James Wilson", creationDate: "2023-07-28", dueDate: "2023-08-28", total: 220, email: 'sophia.roberts24@gmail.com' },
        { id: 9, orderId: "#3009", status: "paid", customer: "Emily Jameson", creationDate: "2023-08-05", dueDate: "2023-09-05", total: 130, email: 'james.wilson2023@gmail.com' },
        { id: 10, orderId: "#3011", status: "unpaid", customer: "Chris Wilson", creationDate: "2023-07-18", dueDate: "2023-08-18", total: 140, email: 'chloe.miller_31@gmail.com' },
        { id: 11, orderId: "#3012", status: "paid", customer: "David Clark", creationDate: "2023-08-25", dueDate: "2023-09-25", total: 110, email: 'john.doe123@gmail.com' },
        { id: 12, orderId: "#3013", status: "unpaid", customer: "Mia Stone", creationDate: "2023-07-17", dueDate: "2023-08-17", total: 160, email: 'sarah.miller_89@gmail.com' },
        { id: 13, orderId: "#3014", status: "paid", customer: "Oliver Green", creationDate: "2023-08-09", dueDate: "2023-09-09", total: 190, email: 'mike.brown87@gmail.com' },
        { id: 14, orderId: "#3015", status: "unpaid", customer: "Rachel Adams", creationDate: "2023-07-20", dueDate: "2023-08-20", total: 210, email: 'jason.smith001@gmail.com' },
        { id: 15, orderId: "#3016", status: "paid", customer: "Johnathan Doe", creationDate: "2023-08-14", dueDate: "2023-09-14", total: 170, email: 'lisa.jones2023@gmail.com' },
        { id: 16, orderId: "#3016", status: "unpaid", customer: "Olivia Taylor", creationDate: "2023-07-12", dueDate: "2023-08-12", total: 230, email: 'mark.brown_94@gmail.com' },
        { id: 17, orderId: "#3017", status: "paid", customer: "Ethan Harris", creationDate: "2023-08-20", dueDate: "2023-09-20", total: 210, email: 'emily.white09@gmail.com' },
        { id: 18, orderId: "#3018", status: "unpaid", customer: "Charlotte Lewis", creationDate: "2023-07-26", dueDate: "2023-08-26", total: 190, email: 'david_clark88@gmail.com' },
        { id: 19, orderId: "#3019", status: "paid", customer: "Grace Morgan", creationDate: "2023-08-11", dueDate: "2023-09-11", total: 140, email: 'anna.martin77@gmail.com' },
        { id: 20, orderId: "#3020", status: "unpaid", customer: "Zoe Harris", creationDate: "2023-07-19", dueDate: "2023-08-19", total: 250, email: 'kevin.lee_56@gmail.com' }
    ];

    const filteredInvoices = invoice.filter(inv => {
        console.log(inv.status.toLowerCase())
        if (status === 'All Invoices') return true;
        return inv.status.toLowerCase() === status;
    });

    const handleClickAway = (event) => {
        if (filterRef.current && !filterRef.current.contains(event.target)) {
            setShowFilter(false);
        }
    };

    useEffect(() => {
        document.addEventListener("mousedown", handleClickAway);
        return () => {
            document.removeEventListener("mousedown", handleClickAway);
        };
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownOpen !== null &&
                dropdownRefs.current[dropdownOpen] &&
                !dropdownRefs.current[dropdownOpen].contains(event.target)
            ) {
                setDropdownOpen(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [dropdownOpen]);

    const goToPage = (page) => setCurrentPage(page);
    const previousPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
    const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

    const handleShowFilter = () => setShowFilter((prev) => !prev);

    const toggleSelectAll = () => {
        if (selected.length === invoice.length) {
            setSelected([]);
        } else {
            setSelected(invoice.map((inv) => inv.id));
        }
    };

    const toggleRow = (invoiceId) => {
        setSelected((prevSelected) =>
            prevSelected.includes(invoiceId)
                ? prevSelected.filter((id) => id !== invoiceId)
                : [...prevSelected, invoiceId]
        );
    };

    const toggleDropdown = (invoiceId) => {
        setDropdownOpen((prev) => (prev === invoiceId ? null : invoiceId));
    };

    return (
        <>
            <main>
                <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
                    {/* <!-- Breadcrumb Start --> */}
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90 mb-5">Invoices</h2>
                    {/* <!-- Breadcrumb End --> */}

                    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] xs:px-6">
                        <div id="invoice-overview" className="">
                            <div className="rounded-2xl border-b border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-red/[0.03] xs:px-6">
                                <div className="mb-6 flex justify-between">
                                    <div>
                                        <h3 className="text-sm mt-5 font-medium text-gray-800 dark:text-white/90">
                                            Overview
                                        </h3>
                                    </div>
                                    <div className="">
                                        <button className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-[#5179fa] shadow-theme-xs hover:bg-[#5179fa]">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus-icon lucide-plus"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                                            Create an Invoice
                                        </button>
                                    </div>
                                </div>
                                <div className="mb-4 grid grid-cols-1 rounded-xl border border-gray-200 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0 dark:divide-gray-800 dark:border-gray-800">
                                    <div className="border-b p-5 sm:border-r lg:border-b-0">
                                        <p className="mb-1.5 text-sm text-gray-400 dark:text-gray-500">
                                            Overdue
                                        </p>
                                        <h3 className="text-3xl text-gray-800 dark:text-white/90">
                                            $120.80
                                        </h3>
                                    </div>
                                    <div className="border-b p-5 lg:border-b-0">
                                        <p className="mb-1.5 text-sm text-gray-400 dark:text-gray-500">
                                            Due within next 30 days
                                        </p>
                                        <h3 className="text-3xl text-gray-800 dark:text-white/90">
                                            0.00
                                        </h3>
                                    </div>
                                    <div className="border-b p-5 sm:border-r sm:border-b-0">
                                        <p className="mb-1.5 text-sm text-gray-400 dark:text-gray-500">
                                            Average time to get paid
                                        </p>
                                        <h3 className="text-3xl text-gray-800 dark:text-white/90">
                                            24 days
                                        </h3>
                                    </div>
                                    <div className="p-5">
                                        <p className="mb-1.5 text-sm text-gray-400 dark:text-gray-500">
                                            Upcoming Payout
                                        </p>
                                        <h3 className="text-3xl text-gray-800 dark:text-white/90">
                                            $3,450.50
                                        </h3>
                                    </div>
                                </div>
                            </div>
                            {/* table */}
                            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
                                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-800">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                                            Invoices
                                        </h3>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            Your most recent invoices list
                                        </p>
                                    </div>


                                    <div className="flex gap-3.5">
                                        {/* Filter Status Buttons */}
                                        <div className="hidden h-11 items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 lg:inline-flex dark:bg-gray-900">
                                            <button
                                                onClick={() => handleFilterStatus('All Invoices')}
                                                className={`text-theme-sm h-10 rounded-md px-3 py-2 font-medium hover:text-gray-900 dark:hover:text-white text-gray-500 dark:text-gray-400 ${status === 'All Invoices' ? 'shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gray-800' : 'text-gray-500 dark:text-gray-400'}`}
                                            >
                                                All Invoices
                                            </button>
                                            <button
                                                onClick={() => handleFilterStatus('Unpaid')}
                                                className={`text-theme-sm h-10 rounded-md px-3 py-2 font-medium hover:text-gray-900 dark:hover:text-white text-gray-500 dark:text-gray-400 ${status === 'Unpaid' ? 'shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gray-800' : 'text-gray-500 dark:text-gray-400'}`}
                                            >
                                                Unpaid
                                            </button>
                                            <button
                                                onClick={() => handleFilterStatus('Draft')}
                                                className={`text-theme-sm h-10 rounded-md px-3 py-2 font-medium hover:text-gray-900 dark:hover:text-white text-gray-500 dark:text-gray-400 ${status === 'Draft' ? 'shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gray-800' : 'text-gray-500 dark:text-gray-400'}`}
                                            >
                                                Draft
                                            </button>
                                        </div>

                                        {/* Filter Section (Search & Filter Dropdown) */}
                                        <div className="hidden flex-col gap-3 sm:flex sm:flex-row sm:items-center">
                                            {/* Search Input */}
                                            <div className="relative">
                                                <span className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                                                    <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path fillRule="evenodd" clipRule="evenodd" d="M3.04199 9.37363C3.04199 5.87693 5.87735 3.04199 9.37533 3.04199C12.8733 3.04199 15.7087 5.87693 15.7087 9.37363C15.7087 12.8703 12.8733 15.7053 9.37533 15.7053C5.87735 15.7053 3.04199 12.8703 3.04199 9.37363ZM9.37533 1.54199C5.04926 1.54199 1.54199 5.04817 1.54199 9.37363C1.54199 13.6991 5.04926 17.2053 9.37533 17.2053C11.2676 17.2053 13.0032 16.5344 14.3572 15.4176L17.1773 18.238C17.4702 18.5309 17.945 18.5309 18.2379 18.238C18.5308 17.9451 18.5309 17.4703 18.238 17.1773L15.4182 14.3573C16.5367 13.0033 17.2087 11.2669 17.2087 9.37363C17.2087 5.04817 13.7014 1.54199 9.37533 1.54199Z" fill=""></path>
                                                    </svg>
                                                </span>
                                                <input
                                                    type="text"
                                                    placeholder="Search..."
                                                    className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pr-4 pl-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden xl:w-[300px] dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                                />
                                            </div>

                                            {/* Filter Dropdown Button */}
                                            <div className="relative">
                                                <button
                                                    className="shadow-theme-xs flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 sm:w-auto sm:min-w-[100px] dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
                                                    onClick={handleShowFilter}
                                                    type="button"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="20"
                                                        height="20"
                                                        viewBox="0 0 20 20"
                                                        fill="none"
                                                    >
                                                        <path
                                                            d="M14.6537 5.90414C14.6537 4.48433 13.5027 3.33331 12.0829 3.33331C10.6631 3.33331 9.51206 4.48433 9.51204 5.90415M14.6537 5.90414C14.6537 7.32398 13.5027 8.47498 12.0829 8.47498C10.663 8.47498 9.51204 7.32398 9.51204 5.90415M14.6537 5.90414L17.7087 5.90411M9.51204 5.90415L2.29199 5.90411M5.34694 14.0958C5.34694 12.676 6.49794 11.525 7.91777 11.525C9.33761 11.525 10.4886 12.676 10.4886 14.0958M5.34694 14.0958C5.34694 15.5156 6.49794 16.6666 7.91778 16.6666C9.33761 16.6666 10.4886 15.5156 10.4886 14.0958M5.34694 14.0958L2.29199 14.0958M10.4886 14.0958L17.7087 14.0958"
                                                            stroke="currentColor"
                                                            strokeWidth="1.5"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                    Filter
                                                </button>

                                                {showFilter && (
                                                    <div
                                                        ref={filterRef}
                                                        className="absolute right-0 z-10 mt-2 w-56 rounded-lg border border-gray-200 bg-white p-4 shadow-lg dark:border-gray-700 dark:bg-gray-800"
                                                    >
                                                        {/* Filter Inputs */}
                                                        <div className="mb-5">
                                                            <label className="mb-2 block text-xs font-medium text-gray-700 dark:text-gray-300">
                                                                Category
                                                            </label>
                                                            <input
                                                                type="text"
                                                                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-10 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                                                placeholder="Search category..."
                                                            />
                                                        </div>
                                                        <div className="mb-5">
                                                            <label className="mb-2 block text-xs font-medium text-gray-700 dark:text-gray-300">
                                                                Customer
                                                            </label>
                                                            <input
                                                                type="text"
                                                                className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-10 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
                                                                placeholder="Search customer..."
                                                            />
                                                        </div>
                                                        <button className="bg-brand-500 hover:bg-brand-600 h-10 w-full rounded-lg px-3 py-2 text-sm font-medium text-white">
                                                            Apply
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        {/* Export Button */}
                                        <button className="shadow-theme-xs flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-[11px] text-sm font-medium text-gray-700 sm:w-auto dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                <path d="M16.6671 13.3333V15.4166C16.6671 16.1069 16.1074 16.6666 15.4171 16.6666H4.58301C3.89265 16.6666 3.33301 16.1069 3.33301 15.4166V13.3333M10.0013 3.33325L10.0013 13.3333M6.14553 7.18708L9.99958 3.33549L13.8539 7.18708" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                                            </svg>
                                            Export
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="custom-scrollbar overflow-x-auto">
                                <table className="w-full table-auto">
                                    <thead>
                                        <tr className="border-b border-gray-200 dark:divide-gray-800 dark:border-gray-800">
                                            <th className="p-4 whitespace-nowrap pl-8">
                                                <div className="flex w-full cursor-pointer items-center justify-between">
                                                    <div className="flex items-center gap-3">
                                                        <label className="flex cursor-pointer items-center text-sm font-medium text-gray-700 select-none dark:text-gray-400">
                                                            <span className="relative">
                                                                <input
                                                                    type="checkbox"
                                                                    className="sr-only"
                                                                    onChange={toggleSelectAll}
                                                                    checked={selected.length === invoice.length}
                                                                />
                                                                <span
                                                                    className={`flex h-4 w-4 items-center justify-center rounded-sm border-[1.25px] bg-transparent border-gray-300 dark:border-gray-700 ${selected.length === invoice.length ? 'border-brand-500 bg-brand-500' : 'bg-transparent border-gray-300 dark:border-gray-700'}`}
                                                                >
                                                                    <span className={`opacity-0 ${selected.length === invoice.length ? '' : 'opacity-0'}`}>
                                                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                                            <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="1.6666" strokeLinecap="round" strokeLinejoin="round"></path>
                                                                        </svg>
                                                                    </span>
                                                                </span>
                                                            </span>
                                                        </label>
                                                    </div>
                                                </div>
                                            </th>
                                            <th
                                                className="cursor-pointer text-left text-xs font-medium text-gray-700 dark:text-gray-400"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Invoice Number</p>
                                                </div>
                                            </th>
                                            <th
                                                className="cursor-pointer p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400"
                                                onClick={() => sort('customer')}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Customer</p>
                                                    <span className="flex flex-col gap-0.5">
                                                        <svg
                                                            className={`${sortBy === 'customer' && sortDirection === 'asc' ? 'text-brand-500' : 'text-gray-300'}`}
                                                            width="8"
                                                            height="5"
                                                            viewBox="0 0 8 5"
                                                            fill="none"
                                                        >
                                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                                        </svg>
                                                        <svg
                                                            className={`${sortBy === 'customer' && sortDirection === 'desc' ? 'text-brand-500' : 'text-gray-300'}`}
                                                            width="8"
                                                            height="5"
                                                            viewBox="0 0 8 5"
                                                            fill="none"
                                                        >
                                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                                        </svg>
                                                    </span>
                                                </div>
                                            </th>
                                            <th
                                                className="cursor-pointer p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400"
                                                onClick={() => sort('email')}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Email</p>
                                                    <span className="flex flex-col gap-0.5">
                                                        <svg
                                                            className={`${sortBy === 'email' && sortDirection === 'asc' ? 'text-brand-500' : 'text-gray-300'}`}
                                                            width="8"
                                                            height="5"
                                                            viewBox="0 0 8 5"
                                                            fill="none"
                                                        >
                                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                                        </svg>
                                                        <svg
                                                            className={`${sortBy === 'email' && sortDirection === 'desc' ? 'text-brand-500' : 'text-gray-300'}`}
                                                            width="8"
                                                            height="5"
                                                            viewBox="0 0 8 5"
                                                            fill="none"
                                                        >
                                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                                        </svg>
                                                    </span>
                                                </div>
                                            </th>
                                            <th
                                                className="cursor-pointer p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400"
                                                onClick={() => sort('creationDate')}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Creation Date</p>
                                                    <span className="flex flex-col gap-0.5">
                                                        <svg
                                                            className={`${sortBy === 'creationDate' && sortDirection === 'asc' ? 'text-brand-500' : 'text-gray-300'}`}
                                                            width="8"
                                                            height="5"
                                                            viewBox="0 0 8 5"
                                                            fill="none"
                                                        >
                                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                                        </svg>
                                                        <svg
                                                            className={`${sortBy === 'creationDate' && sortDirection === 'desc' ? 'text-brand-500' : 'text-gray-300'}`}
                                                            width="8"
                                                            height="5"
                                                            viewBox="0 0 8 5"
                                                            fill="none"
                                                        >
                                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                                        </svg>
                                                    </span>
                                                </div>
                                            </th>
                                            <th
                                                className="cursor-pointer p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400"
                                                onClick={() => sort('dueDate')}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <p className="text-theme-xs font-medium text-gray-700 dark:text-gray-400">Due Date</p>
                                                    <span className="flex flex-col gap-0.5">
                                                        <svg
                                                            className={`${sortBy === 'dueDate' && sortDirection === 'asc' ? 'text-brand-500' : 'text-gray-300'}`}
                                                            width="8"
                                                            height="5"
                                                            viewBox="0 0 8 5"
                                                            fill="none"
                                                        >
                                                            <path d="M4.40962 0.585167C4.21057 0.300808 3.78943 0.300807 3.59038 0.585166L1.05071 4.21327C0.81874 4.54466 1.05582 5 1.46033 5H6.53967C6.94418 5 7.18126 4.54466 6.94929 4.21327L4.40962 0.585167Z" fill="currentColor"></path>
                                                        </svg>
                                                        <svg
                                                            className={`${sortBy === 'dueDate' && sortDirection === 'desc' ? 'text-brand-500' : 'text-gray-300'}`}
                                                            width="8"
                                                            height="5"
                                                            viewBox="0 0 8 5"
                                                            fill="none"
                                                        >
                                                            <path d="M4.40962 4.41483C4.21057 4.69919 3.78943 4.69919 3.59038 4.41483L1.05071 0.786732C0.81874 0.455343 1.05582 0 1.46033 0H6.53967C6.94418 0 7.18126 0.455342 6.94929 0.786731L4.40962 4.41483Z" fill="currentColor"></path>
                                                        </svg>
                                                    </span>
                                                </div>
                                            </th>
                                            <th className="p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400">Total</th>
                                            <th className="p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400">Status</th>
                                            <th className="p-4 text-left text-xs font-medium text-gray-700 dark:text-gray-400">
                                                <div className="relative">
                                                    <span className="sr-only">Action</span>
                                                </div>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-x divide-y divide-gray-200 dark:divide-gray-800">
                                        {filteredInvoices.map((inv) => (
                                            <tr key={inv.id}>
                                                <td className="p-4 whitespace-nowrap">
                                                    <input
                                                        type="checkbox"
                                                        checked={selected.includes(inv.id)}
                                                        onChange={() => toggleRow(inv.id)}
                                                    />
                                                </td>
                                                <td className="p-4 whitespace-nowrap"><span className="text-sm font-medium text-gray-700 dark:text-gray-400">{inv.orderId}</span></td>
                                                <td className="p-4 whitespace-nowrap"><span className="text-sm font-medium text-gray-700 dark:text-gray-400">{inv.customer}</span></td>
                                                <td className="p-4 whitespace-nowrap"><span className="text-sm font-medium text-gray-700 dark:text-gray-400">{inv.email}</span></td>
                                                <td className="p-4 whitespace-nowrap"><span className="text-sm font-medium text-gray-700 dark:text-gray-400">{inv.creationDate}</span></td>
                                                <td className="p-4 whitespace-nowrap"><span className="text-sm font-medium text-gray-700 dark:text-gray-400">{inv.dueDate}</span></td>
                                                <td className="p-4 whitespace-nowrap"><span className="text-sm font-medium text-gray-700 dark:text-gray-400">{inv.total}</span></td>
                                                <td>
                                                    <span
                                                        className={`text-xs font-medium px-2 py-1 rounded-full ${inv.status === "paid"
                                                            ? "bg-green-100 text-green-700"
                                                            : inv.status === "unpaid"
                                                                ? "bg-red-100 text-red-700"
                                                                : "bg-gray-100 text-gray-700"
                                                            }`}
                                                    >
                                                        {inv.status}
                                                    </span>
                                                </td>
                                                <td className="p-4 whitespace-nowrap">
                                                    <div className="relative flex justify-center">
                                                        <button
                                                            onClick={() =>
                                                                setDropdownOpen((prev) => (prev === inv.id ? null : inv.id))
                                                            }
                                                            className="text-gray-500 dark:text-gray-400"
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
                                                                    d="M5.99902 10.245C6.96552 10.245 7.74902 11.0285 7.74902 11.995V12.005C7.74902 12.9715 6.96552 13.755 5.99902 13.755C5.03253 13.755 4.24902 12.9715 4.24902 12.005V11.995C4.24902 11.0285 5.03253 10.245 5.99902 10.245ZM17.999 10.245C18.9655 10.245 19.749 11.0285 19.749 11.995V12.005C19.749 12.9715 18.9655 13.755 17.999 13.755C17.0325 13.755 16.249 12.9715 16.249 12.005V11.995C16.249 11.0285 17.0325 10.245 17.999 10.245ZM13.749 11.995C13.749 11.0285 12.9655 10.245 11.999 10.245C11.0325 10.245 10.249 11.0285 10.249 11.995V12.005C10.249 12.9715 11.0325 13.755 11.999 13.755C12.9655 13.755 13.749 12.9715 13.749 12.005V11.995Z"
                                                                />
                                                            </svg>
                                                        </button>
                                                        {dropdownOpen === inv.id && (
                                                            <div
                                                                ref={(el) => (dropdownRefs.current[inv.id] = el)}
                                                                className="shadow-theme-lg dark:bg-gray-dark absolute right-0 mt-2 w-40 space-y-1 rounded-2xl border border-gray-200 bg-white p-2 dark:border-gray-800"
                                                            >
                                                                <button className="text-theme-xs flex w-full rounded-lg px-3 py-2 text-left font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                                                                    View More
                                                                </button>
                                                                <button className="text-theme-xs flex w-full rounded-lg px-3 py-2 text-left font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-gray-300">
                                                                    Delete
                                                                </button>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="flex flex-col items-center justify-between border-t border-gray-200 px-5 py-4 sm:flex-row dark:border-gray-800">
                                <div className="pb-3 sm:pb-0">
                                    <span className="block text-sm font-medium text-gray-500 dark:text-gray-400">
                                        Showing
                                        <span className="text-gray-800 dark:text-white/90">
                                            {(currentPage - 1) * itemsPerPage + 1}
                                        </span>
                                        to
                                        <span className="text-gray-800 dark:text-white/90">
                                            {currentPage * itemsPerPage}
                                        </span>
                                        of
                                        <span className="text-gray-800 dark:text-white/90">25</span>
                                    </span>
                                </div>

                                <div className="flex w-full items-center justify-between gap-2 rounded-lg bg-gray-50 p-4 sm:w-auto sm:justify-normal sm:bg-transparent sm:p-0 dark:bg-white/[0.03] dark:sm:bg-transparent">
                                    {/* Previous Button */}
                                    <button
                                        onClick={previousPage}
                                        disabled={currentPage === 1}
                                        className={`shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                                            }`}
                                    >
                                        <span>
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
                                                    d="M2.58203 9.99868C2.58174 10.1909 2.6549 10.3833 2.80152 10.53L7.79818 15.5301C8.09097 15.8231 8.56584 15.8233 8.85883 15.5305C9.15183 15.2377 9.152 14.7629 8.85921 14.4699L5.13911 10.7472L16.6665 10.7472C17.0807 10.7472 17.4165 10.4114 17.4165 9.99715C17.4165 9.58294 17.0807 9.24715 16.6665 9.24715L5.14456 9.24715L8.85919 5.53016C9.15199 5.23717 9.15184 4.7623 8.85885 4.4695C8.56587 4.1767 8.09099 4.17685 7.79819 4.46984L2.84069 9.43049C2.68224 9.568 2.58203 9.77087 2.58203 9.99715C2.58203 9.99766 2.58203 9.99817 2.58203 9.99868Z"
                                                    fill=""
                                                ></path>
                                            </svg>
                                        </span>
                                    </button>

                                    {/* Page Info */}
                                    <span className="block text-sm font-medium text-gray-700 sm:hidden dark:text-gray-400">
                                        Page {currentPage} of {totalPages}
                                    </span>

                                    {/* Page Buttons */}
                                    <ul className="hidden items-center gap-0.5 sm:flex">
                                        {visiblePages.map((page) => (
                                            <li key={page}>
                                                <a
                                                    href="#"
                                                    onClick={() => goToPage(page)}
                                                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium ${page === currentPage
                                                        ? "bg-brand-500 text-white"
                                                        : "hover:bg-brand-500 text-gray-700 hover:text-white dark:text-gray-400 dark:hover:text-white"
                                                        }`}
                                                >
                                                    {page}
                                                </a>
                                            </li>
                                        ))}
                                        {visiblePages[visiblePages.length - 1] < totalPages && (
                                            <>
                                                <li>
                                                    <span className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium text-gray-700 dark:text-gray-400">
                                                        ...
                                                    </span>
                                                </li>
                                                <li>
                                                    <a
                                                        href="#"
                                                        onClick={() => goToPage(totalPages)}
                                                        className="hover:bg-brand-500 flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium text-gray-700 hover:text-white dark:text-gray-400 dark:hover:text-white"
                                                    >
                                                        {totalPages}
                                                    </a>
                                                </li>
                                            </>
                                        )}
                                    </ul>

                                    {/* Next Button */}
                                    <button
                                        onClick={nextPage}
                                        disabled={currentPage === totalPages}
                                        className={`shadow-theme-xs flex items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 text-gray-700 hover:bg-gray-50 hover:text-gray-800 sm:p-2.5 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
                                            }`}
                                    >
                                        <span>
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
                                                    d="M17.4165 9.9986C17.4168 10.1909 17.3437 10.3832 17.197 10.53L12.2004 15.5301C11.9076 15.8231 11.4327 15.8233 11.1397 15.5305C10.8467 15.2377 10.8465 14.7629 11.1393 14.4699L14.8594 10.7472L3.33203 10.7472C2.91782 10.7472 2.58203 10.4114 2.58203 9.99715C2.58203 9.58294 2.91782 9.24715 3.33203 9.24715L14.854 9.24715L11.1393 5.53016C10.8465 5.23717 10.8467 4.7623 11.1397 4.4695C11.4327 4.1767 11.9075 4.17685 12.2003 4.46984L17.1578 9.43049C17.3163 9.568 17.4165 9.77087 17.4165 9.99715C17.4165 9.99763 17.4165 9.99812 17.4165 9.9986Z"
                                                    fill=""
                                                ></path>
                                            </svg>
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div >
                    </div >
                </div >
            </main >
        </>
    )
}

export default Invoice