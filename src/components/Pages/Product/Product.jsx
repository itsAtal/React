import React, { useState, useEffect } from 'react';
import Checkbox from "../../common/FormElements/Checkbox"
import { products } from './productData';
import { Link } from 'react-router-dom';

const Product = () => {

    const [selected, setSelected] = useState([]);
    const [sort, setSort] = useState({ key: "name", asc: true });
    const [page, setPage] = useState(1);
    const perPage = 7;
    const [isChecked, setIsChecked] = useState(false);

    const handleCheckboxChange = (productId) => {
        setSelected((prevSelected) => {
            if (prevSelected.includes(productId)) {
                return prevSelected.filter((id) => id !== productId);
            } else {
                return [...prevSelected, productId];
            }
        });
    };

    const handleHeaderCheckboxChange = () => {
        if (selected.length === products.length) {
            // Deselect all
            setSelected([]);
        } else {
            // Select all
            setSelected(products.map((product) => product.id));
        }
    };

    // Sorting logic
    const sortBy = (key) => {
        if (sort.key === key) {
            setSort((prevSort) => ({ ...prevSort, asc: !prevSort.asc }));
        } else {
            setSort({ key, asc: true });
        }
    };

    // Sorting products
    const sortedProducts = () => {
        return [...products].sort((a, b) => {
            let valA = a[sort.key];
            let valB = b[sort.key];
            if (sort.key === "price") {
                valA = parseFloat(valA.replace(/[^\d.]/g, ""));
                valB = parseFloat(valB.replace(/[^\d.]/g, ""));
            }
            if (valA < valB) return sort.asc ? -1 : 1;
            if (valA > valB) return sort.asc ? 1 : -1;
            return 0;
        });
    };

    // Paginated products
    const paginatedProducts = () => {
        const start = (page - 1) * perPage;
        return sortedProducts().slice(start, start + perPage);
    };

    const totalPages = () => {
        return Math.ceil(products.length / perPage);
    };

    const toggleSelect = (id) => {
        if (selected.includes(id)) {
            setSelected(selected.filter((i) => i !== id));
        } else {
            setSelected([...selected, id]);
        }
    };

    const isAllSelected = selected.length === products.length;

    const startItem = () => {
        return products.length === 0 ? 0 : (page - 1) * perPage + 1;
    };

    const endItem = () => {
        return Math.min(page * perPage, products.length);
    };

    // Pagination functions
    const goToPage = (n) => {
        if (n >= 1 && n <= totalPages()) setPage(n);
    };

    const prevPage = () => {
        if (page > 1) setPage(page - 1);
    };

    const nextPage = () => {
        if (page < totalPages()) setPage(page + 1);
    };
    return (
        <>
            <main>
                <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
                    {/* <!-- Breadcrumb Start --> */}
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90 mb-5">Products</h2>
                    {/* <!-- Breadcrumb End --> */}

                    <div
                        className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]"
                    >
                        <div id="product" className="min-h-screen">

                            <div
                                className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] xs:px-6"
                            >
                                <div
                                    className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-800 dark:text-white/90">
                                            Products List
                                        </h3>

                                        <p
                                            className="mx-auto w-full max-w-[380px] text-center text-xs text-gray-500 sm:text-medium"
                                        >
                                            Track your store's progress to boost your sales.
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <button
                                            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base font-medium text-gray-700 shadow-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                                        >
                                            Export
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-download-icon lucide-download"><path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" /></svg>
                                        </button>

                                        <Link to='/add-product'>
                                            <button
                                                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-[#5179fa] shadow-theme-xs hover:bg-[#5179fa]"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus-icon lucide-plus"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                                                Add Product
                                            </button>
                                        </Link>
                                    </div>
                                </div>

                                <hr />

                                <div
                                    className="flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div className="hidden m-4 lg:block">
                                        <form>
                                            <div className="relative">
                                                <span className="absolute top-1/2 left-4 -translate-y-1/2">
                                                    <svg className="fill-gray-500 dark:fill-gray-400" width="15" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M3.04175 9.37363C3.04175 5.87693 5.87711 3.04199 9.37508 3.04199C12.8731 3.04199 15.7084 5.87693 15.7084 9.37363C15.7084 12.8703 12.8731 15.7053 9.37508 15.7053C5.87711 15.7053 3.04175 12.8703 3.04175 9.37363ZM9.37508 1.54199C5.04902 1.54199 1.54175 5.04817 1.54175 9.37363C1.54175 13.6991 5.04902 17.2053 9.37508 17.2053C11.2674 17.2053 13.003 16.5344 14.357 15.4176L17.177 18.238C17.4699 18.5309 17.9448 18.5309 18.2377 18.238C18.5306 17.9451 18.5306 17.4703 18.2377 17.1774L15.418 14.3573C16.5365 13.0033 17.2084 11.2669 17.2084 9.37363C17.2084 5.04817 13.7011 1.54199 9.37508 1.54199Z" fill="currentColor" /></svg>
                                                </span>
                                                <input type="text" placeholder="Search..." className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent py-2.5 pr-4 pl-11 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden sm:w-[300px] sm:min-w-[300px] dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30" />
                                            </div>
                                        </form>
                                    </div>
                                    <div className="">
                                        <button
                                            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base font-normal text-gray-700 shadow-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200"
                                        >
                                            <svg
                                                className="stroke-current fill-white dark:fill-gray-800"
                                                width="20"
                                                height="20"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M2.29004 5.90393H17.7067"
                                                    stroke=""
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                                <path
                                                    d="M17.7075 14.0961H2.29085"
                                                    stroke=""
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                                <path
                                                    d="M12.0826 3.33331C13.5024 3.33331 14.6534 4.48431 14.6534 5.90414C14.6534 7.32398 13.5024 8.47498 12.0826 8.47498C10.6627 8.47498 9.51172 7.32398 9.51172 5.90415C9.51172 4.48432 10.6627 3.33331 12.0826 3.33331Z"
                                                    fill=""
                                                    stroke=""
                                                    strokeWidth="1.5"
                                                />
                                                <path
                                                    d="M7.91745 11.525C6.49762 11.525 5.34662 12.676 5.34662 14.0959C5.34661 15.5157 6.49762 16.6667 7.91745 16.6667C9.33728 16.6667 10.4883 15.5157 10.4883 14.0959C10.4883 12.676 9.33728 11.525 7.91745 11.525Z"
                                                    fill=""
                                                    stroke=""
                                                    strokeWidth="1.5"
                                                />
                                            </svg>
                                            Filter
                                        </button>
                                    </div>
                                </div>
                                <hr />

                                <div className="w-full overflow-x-auto">
                                    <table className="min-w-full">
                                        {/* <!-- table header start --> */}
                                        <thead>
                                            <tr className="border-gray-100 border-y dark:border-gray-800">
                                                <th className="py-3">
                                                    <div className="flex items-center w-1 h-1"
                                                        checked={isChecked}>
                                                        <Checkbox
                                                            checked={isAllSelected}
                                                            onChange={handleHeaderCheckboxChange}
                                                        />
                                                    </div>
                                                </th>
                                                <th className="py-3">
                                                    <div className="flex items-center">
                                                        <p
                                                            className="font-medium text-gray-500 text-xs dark:text-gray-400"
                                                        >
                                                            Products
                                                        </p>
                                                    </div>
                                                </th>
                                                <th className="py-3">
                                                    <div className="flex items-center">
                                                        <p
                                                            className="font-medium text-gray-500 text-xs dark:text-gray-400"
                                                        >
                                                            Category
                                                        </p>
                                                    </div>
                                                </th>
                                                <th className="py-3">
                                                    <div className="flex items-center">
                                                        <p
                                                            className="font-medium text-gray-500 text-xs dark:text-gray-400"
                                                        >
                                                            Brand
                                                        </p>
                                                    </div>
                                                </th>
                                                <th className="py-3">
                                                    <div className="flex items-center">
                                                        <p
                                                            className="font-medium text-gray-500 text-xs dark:text-gray-400"
                                                        >
                                                            Price
                                                        </p>
                                                    </div>
                                                </th>
                                                <th className="py-3">
                                                    <div className="flex items-center col-span-2">
                                                        <p
                                                            className="font-medium text-gray-500 text-xs dark:text-gray-400"
                                                        >
                                                            Stock
                                                        </p>
                                                    </div>
                                                </th>
                                                <th className="py-3">
                                                    <div className="flex items-center col-span-2">
                                                        <p
                                                            className="font-medium text-gray-500 text-xs dark:text-gray-400"
                                                        >
                                                            Created At
                                                        </p>
                                                    </div>
                                                </th>
                                                <th className="py-3">
                                                    <div className="flex items-center col-span-2">
                                                        <p
                                                            className="font-medium text-gray-500 text-xs dark:text-gray-400"
                                                        >
                                                        </p>
                                                    </div>
                                                </th>
                                            </tr>
                                        </thead>
                                        {/* <!-- table header end --> */}

                                        <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                                            {paginatedProducts().map((product) => (
                                                <tr key={product.id}>
                                                    <td className="py-3">
                                                        <div className="flex items-center">
                                                            <div className="flex items-center gap-3">
                                                                <div className="h-[50px] w-[50px] overflow-hidden rounded-md">
                                                                    <Checkbox
                                                                        checked={selected.includes(product.id)}
                                                                        onChange={() => handleCheckboxChange(product.id)}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-3">
                                                        <div className="flex items-center">
                                                            <div className="flex items-center gap-3">
                                                                <div className="h-[50px] w-[50px] overflow-hidden rounded-md">
                                                                    <img src={product.image} alt={product.name} />
                                                                </div>
                                                                <div>
                                                                    <p className="font-medium text-gray-800 text-sm dark:text-white/90">{product.name}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-3">
                                                        <div className="flex items-center">
                                                            <p className="text-gray-500 text-sm dark:text-gray-400">{product.category}</p>
                                                        </div>
                                                    </td>
                                                    <td className="py-3">
                                                        <div className="flex items-center">
                                                            <p className="text-gray-500 text-sm dark:text-gray-400">{product.brand}</p>
                                                        </div>
                                                    </td>
                                                    <td className="py-3">
                                                        <div className="flex items-center">
                                                            <p className="text-gray-500 text-sm dark:text-gray-400">{product.price}</p>
                                                        </div>
                                                    </td>
                                                    <td className="py-3">
                                                        <div className="flex items-center">
                                                            <p className={`rounded-full px-2 py-0.5 text-xs font-medium ${product.stock === "In Stock" ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                                                {product.stock}
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="py-3">
                                                        <div className="flex items-center">
                                                            <p className="text-gray-500 text-sm dark:text-gray-400">{product.createdAt}</p>
                                                        </div>
                                                    </td>
                                                    <td className="py-3">
                                                        {/* Add any custom actions for each row here */}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>

                                    </table>
                                    <div className='flex flex-col gap-2 mb-4 sm:flex-row sm:items-center sm:justify-between'>
                                        <div className='flex gap-1'>
                                            <span className='block text-sm font-medium text-gray-500 dark:text-gray-400'>
                                                Showing
                                            </span>
                                            <span className='text-gray-800 text-sm font-medium dark:text-white/90'>
                                                {startItem()}
                                            </span>
                                            <span className='block text-sm font-medium text-gray-500 dark:text-gray-400'>
                                                to
                                            </span>
                                            <span className='text-gray-800 text-sm font-medium dark:text-white/90'>
                                                {endItem()}
                                            </span>
                                            <span className='block text-sm font-medium text-gray-500 dark:text-gray-400'>
                                                of
                                            </span>
                                            <span className='text-gray-800 text-sm font-medium dark:text-white/90'>
                                                {products.length}
                                            </span>
                                        </div>
                                        <div className='flex w-full items-center justify-between gap-2 rounded-lg bg-gray-50 p-4 sm:w-auto sm:justify-normal sm:rounded-none sm:bg-transparent sm:p-0 dark:bg-gray-900 dark:sm:bg-transparent'>
                                            <button
                                                className='inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base font-medium text-gray-700 shadow-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200'
                                                onClick={prevPage} disabled={page === 1}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeinejoin="round" className="lucide lucide-arrow-left-icon lucide-arrow-left"><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
                                            </button>
                                            {Array.from({ length: totalPages() }, (_, index) => (
                                                <button
                                                    key={index + 1}
                                                    className={`inline-flex items-center justify-center text-base font-medium rounded-full 
                                                            ${page === index + 1
                                                            ? 'inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-[#5179fa] shadow-theme-xs hover:bg-[#5179fa]'
                                                            : 'inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base font-medium text-gray-700 shadow-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200'}`}
                                                    onClick={() => goToPage(index + 1)}
                                                >
                                                    {index + 1}
                                                </button>
                                            ))}

                                            <button
                                                className='inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-base font-medium text-gray-700 shadow-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200'
                                                onClick={nextPage} disabled={page === totalPages()}>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeinejoin="round" className="lucide lucide-arrow-right-icon lucide-arrow-right"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>

                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* <!-- BEGIN MODAL --> */}
                    {/* <include src="./partials/calendar-event-modal.html" /> */}
                    {/* <!-- END MODAL --> */}
                </div>
            </main >
        </>
    )
}

export default Product