import Chart01 from "../common/Graphs/Chart01";
import Chart02 from "../common/Graphs/Chart02";
import Chart03 from "../common/Graphs/Chart03";
import Map01 from "../common/Graphs/Map01";
import MetricGroup01 from "../common/Graphs/MetricGroup01";
import Table01 from "../common/Graphs/Table01";

export default function MainLayout() {
    return (
        <>
            <main>
                <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
                    <div className="grid grid-cols-12 gap-4 md:gap-6">
                        <div className="col-span-12 space-y-6 xl:col-span-7">
                            {/* <!-- Metric Group One --> */}
                            <MetricGroup01 />
                            {/* <!-- Metric Group One --> */}

                            {/* <!-- ====== Chart One Start --> */}
                            <Chart01 />
                            {/* <!-- ====== Chart One End --> */}
                        </div>
                        <div className="col-span-12 xl:col-span-5">
                            {/* <!-- ====== Chart Two Start --> */}
                            <Chart02 />
                            {/* <!-- ====== Chart Two End --> */}
                        </div>

                        <div className="col-span-12">
                            {/* <!-- ====== Chart Three Start --> */}
                            <Chart03 />
                            {/* <!-- ====== Chart Three End --> */}
                        </div>

                        <div className="col-span-12 xl:col-span-5">
                            {/* <!-- ====== Map One Start --> */}
                            <Map01 />
                            {/* <!-- ====== Map One End --> */}
                        </div>

                        <div className="col-span-12 xl:col-span-7">
                            {/* <!-- ====== Table One Start --> */}
                            <Table01 />
                            {/* <!-- ====== Table One End --> */}
                        </div>
                    </div>
                </div>
            </main>
        </>
    )
}