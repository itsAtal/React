import { useState } from "react"
import Dropdown from "../../common/FormElements/Dropdown"
import InputField from "../../common/FormElements/InputField"
import Label from "../../common/FormElements/Label"
import NumberInput from "../../common/FormElements/NumberInput"
import TextArea from "../../common/FormElements/TextArea"

const AddProduct = () => {
    const [quantity, setQuantity] = useState(1)

    const handleQuantityChange = (value) => {
        setQuantity(value);
    };
    return (
        <>
            <main>
                <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
                    {/* <!-- Breadcrumb Start --> */}
                    <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90 mb-5">Add Product</h2>
                    {/* <!-- Breadcrumb End --> */}

                    <div
                        className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] xs:px-6"
                    >
                        <div id="add-product" className="">
                            <div
                                className="rounded-2xl border-b border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-red/[0.03] xs:px-6"
                            >
                                <h3 className="text-lg font-medium text-gray-800 dark:text-white/90">
                                    Product Description
                                </h3>
                            </div>

                            <div className="p-4 sm:p-6 dark:border-gray-800">
                                <form>
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div>
                                            <Label text={"Product Name"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                            <InputField
                                                name={"productName"}
                                                id={"producName"}
                                                placeholder={"Enter Product Name"}
                                                class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"}
                                            />
                                        </div>

                                        <div>
                                            <Label text={"Category"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                            <Dropdown placeholder={"Select Category"} id={"category"} name={"category"}
                                                options={[
                                                    "Laptop",
                                                    "Phone",
                                                    "Watch",
                                                    "Electronics",
                                                    "Accessories"
                                                ]} />
                                        </div>
                                        <div>
                                            <Label text={"Brand"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                            <Dropdown placeholder={"Select Brand"} id={"brand"} name={"brand"}
                                                options={[
                                                    "Apple",
                                                    "Samsung",
                                                    "Lg"
                                                ]} />
                                        </div>
                                        <div>
                                            <Label text={"Color"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                            <Dropdown placeholder={"Select Color"} id={"color"} name={"color"}
                                                options={[
                                                    "Black",
                                                    "White",
                                                    "Silver",
                                                    "Blue",
                                                    "Gold"
                                                ]} />
                                        </div>
                                        <div className="col-span-full">
                                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                                                <div>
                                                    <Label text={"Weight(Kg)"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                    <NumberInput id={'weight'} name={"weight"} placeholder={"50"} class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"} />
                                                </div>
                                                <div>
                                                    <Label text={"Length (cm)"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                    <NumberInput id={"length"} name={"length"} placeholder={"120"} class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"} />
                                                </div>
                                                <div>
                                                    <Label text={"Width (cm)"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                    <NumberInput id={"width"} name={"width"} placeholder={"23"} class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-span-full">
                                            <Label text={"Description"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                            <TextArea placeholder={"Receipt Info (optional)"} rows={7} id={"description"} name={"description"}
                                                class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 w-full resize-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"}
                                            />
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4">
                        <div
                            className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] xs:px-6"
                        >
                            <div id="product-price" className="">
                                <div
                                    className="rounded-2xl border-b border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-red/[0.03] xs:px-6"
                                >
                                    <h3 className="text-lg font-medium text-gray-800 dark:text-white/90">
                                        Price And Availability
                                    </h3>
                                </div>

                                <div className="p-4 sm:p-6 dark:border-gray-800">
                                    <form>
                                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                            <div className="col-span-full">
                                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                                                    <div>
                                                        <Label text={"Weight(Kg)"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                        <NumberInput id={'weight'} name={"weight2"} placeholder={"50"} class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"} />
                                                    </div>
                                                    <div>
                                                        <Label text={"Length (cm)"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                        <NumberInput id={"length"} name={"length2"} placeholder={"120"} class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"} />
                                                    </div>
                                                    <div>
                                                        <Label text={"Width (cm)"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                        <NumberInput id={"width"} name={"width2"} placeholder={"23"} class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"} />
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <Label text={"Stock Quantity"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                <div className="flex h-11 divide-x divide-gray-300 overflow-hidden rounded-lg border border-gray-300 dark:divide-gray-800 dark:border-gray-700">
                                                    <button
                                                        onClick={() => setQuantity(prevQuantity => prevQuantity - 1)}
                                                        type="button"
                                                        className={`inline-flex h-11 w-11 items-center justify-center bg-white text-gray-700 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'}`}
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus-icon lucide-minus"><path d="M5 12h14" /></svg>
                                                    </button>
                                                    <div className="flex-1">
                                                        <InputField
                                                            name={"quantity"}
                                                            id={"quantity"}
                                                            value={quantity}
                                                            onChange={handleQuantityChange}
                                                            class={"h-full w-full border-0 bg-white text-center text-sm text-gray-700 outline-none focus:ring-0 dark:bg-gray-900 dark:text-gray-400"}
                                                        />
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() => setQuantity(prevQuantity => prevQuantity + 1)}
                                                        className={`inline-flex h-11 w-11 items-center justify-center bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white'}`}
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus-icon lucide-plus"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                                                    </button>
                                                </div>
                                            </div>

                                            <div>
                                                <Label text={"Availability Status"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                <Dropdown placeholder={"Select Availability"} id={"availability"} name={"availability"}
                                                    options={[
                                                        "In Stock",
                                                        "Out of Stock"
                                                    ]} />
                                            </div>

                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4">
                        <div
                            className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] xs:px-6"
                        >
                            <div id="" className="">
                                <div
                                    className="rounded-2xl border-b border-gray-200 bg-white px-4 pb-3 pt-4 dark:border-gray-800 dark:bg-white/[0.03] xs:px-6"
                                >
                                    <h3 className="text-lg font-medium text-gray-800 dark:text-white/90">
                                        Products Images
                                    </h3>
                                </div>

                                <div className="space-y-6 border-t border-gray-100 p-5 sm:p-6 dark:border-gray-800">
                                    <form
                                        className="dropzone hover:border-[#5179fa]! dark:hover:border-[#5179fa]! rounded-xl border border-dashed! border-gray-300! bg-gray-50 p-7 lg:p-10 dark:border-gray-700! dark:bg-gray-900"
                                        id="demo-upload"
                                        action="/upload"
                                    >
                                        <div className="dz-message m-0!">
                                            <div className="mb-[22px] flex justify-center">
                                                <div
                                                    className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-gray-200 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                                                >
                                                    <svg
                                                        className="fill-current"
                                                        width="25"
                                                        height="24"
                                                        viewBox="0 0 29 28"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            clipRule="evenodd"
                                                            d="M14.5019 3.91699C14.2852 3.91699 14.0899 4.00891 13.953 4.15589L8.57363 9.53186C8.28065 9.82466 8.2805 10.2995 8.5733 10.5925C8.8661 10.8855 9.34097 10.8857 9.63396 10.5929L13.7519 6.47752V18.667C13.7519 19.0812 14.0877 19.417 14.5019 19.417C14.9161 19.417 15.2519 19.0812 15.2519 18.667V6.48234L19.3653 10.5929C19.6583 10.8857 20.1332 10.8855 20.426 10.5925C20.7188 10.2995 20.7186 9.82463 20.4256 9.53184L15.0838 4.19378C14.9463 4.02488 14.7367 3.91699 14.5019 3.91699ZM5.91626 18.667C5.91626 18.2528 5.58047 17.917 5.16626 17.917C4.75205 17.917 4.41626 18.2528 4.41626 18.667V21.8337C4.41626 23.0763 5.42362 24.0837 6.66626 24.0837H22.3339C23.5766 24.0837 24.5839 23.0763 24.5839 21.8337V18.667C24.5839 18.2528 24.2482 17.917 23.8339 17.917C23.4197 17.917 23.0839 18.2528 23.0839 18.667V21.8337C23.0839 22.2479 22.7482 22.5837 22.3339 22.5837H6.66626C6.25205 22.5837 5.91626 22.2479 5.91626 21.8337V18.667Z"
                                                            fill=""
                                                        />
                                                    </svg>
                                                </div>
                                            </div>
                                            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                                                <span className="font-medium text-gray-800 dark:text-white/90">Click to upload </span> 
                                                or drag and drop SVG, PNG, JPG or GIF (MAX. 800x400px)
                                            </p>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end mt-4 mb-4">
                        <button className="shadow-theme-xs inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-gray-700 ring-1 ring-gray-300 transition hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03]">
                            Draft
                        </button>

                        <button className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-white transition rounded-lg bg-[#5179fa] shadow-theme-xs hover:bg-[#5179fa]">
                            Publish Product
                        </button>
                    </div>
                </div>
            </main >
        </>
    )

}

export default AddProduct