import Dropdown from "../../common/FormElements/Dropdown"
import InputField from "../../common/FormElements/InputField"
import Label from "../../common/FormElements/Label"
import NumberInput from "../../common/FormElements/NumberInput"
import TextArea from "../../common/FormElements/TextArea"

const AddProduct = () => {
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
                        <div id="add-product" className="min-h-screen">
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
                                                placeholder={"Enter Product Name"}
                                                class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"}
                                            />
                                        </div>

                                        <div>
                                            <Label text={"Category"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                            <Dropdown placeholder={"Select Category"}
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
                                            <Dropdown placeholder={"Select Brand"}
                                                options={[
                                                    "Apple",
                                                    "Samsung",
                                                    "Lg"
                                                ]} />
                                        </div>
                                        <div>
                                            <Label text={"Color"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                            <Dropdown placeholder={"Select Color"}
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
                                                    <NumberInput id={'weight'} placeholder={"50"} class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"} />
                                                </div>
                                                <div>
                                                    <Label text={"Length (cm)"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                    <NumberInput id={"length"} placeholder={"120"} class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"} />
                                                </div>
                                                <div>
                                                    <Label text={"Width (cm)"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                                    <NumberInput id={"width"} placeholder={"23"} class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"} />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-span-full">
                                            <Label text={"Description"} class={"mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400"} />
                                            <TextArea placeholder={"Receipt Info (optional)"} rows={7}
                                                class={"dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 w-full resize-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"}
                                            />
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main >
        </>
    )

}

export default AddProduct