"use client";
import { motion } from "framer-motion";
import {
  FiTrendingUp,
  FiUsers,
  FiDownload,
  FiDollarSign,
  FiGlobe,
  FiActivity,
  FiAward,
  FiZap,
} from "react-icons/fi";
import { useState } from "react";

export default function ProjectMetrics() {
  const [selectedPeriod, setSelectedPeriod] = useState("All Time");
  const periods = ["Last Month", "Last Quarter", "Last Year", "All Time"];

  const overallMetrics = [
    { label: "Total Products", value: "45", icon: <FiAward />, change: "+5" },
    { label: "Active Users", value: "48K+", icon: <FiUsers />, change: "+12%" },
    {
      label: "Total Downloads",
      value: "250K+",
      icon: <FiDownload />,
      change: "+18%",
    },
    {
      label: "Revenue (ARR)",
      value: "$12M+",
      icon: <FiDollarSign />,
      change: "+25%",
    },
  ];

  const productPerformance = [
    {
      name: "Eagle Cloud Platform",
      category: "Graduated",
      users: "10,500",
      revenue: "$5.2M",
      growth: "+28%",
      satisfaction: "98%",
      uptime: "99.99%",
    },
    {
      name: "DataFlow Analytics",
      category: "Graduated",
      users: "5,200",
      revenue: "$4.1M",
      growth: "+22%",
      satisfaction: "97%",
      uptime: "99.95%",
    },
    {
      name: "SecureAuth Pro",
      category: "Graduated",
      users: "15,800",
      revenue: "$2.9M",
      growth: "+35%",
      satisfaction: "99%",
      uptime: "99.99%",
    },
    {
      name: "AI Assistant SDK",
      category: "Incubating",
      users: "1,200",
      revenue: "$180K",
      growth: "+45%",
      satisfaction: "92%",
      uptime: "99.5%",
    },
    {
      name: "DevOps Automation Hub",
      category: "Incubating",
      users: "890",
      revenue: "$120K",
      growth: "+38%",
      satisfaction: "94%",
      uptime: "99.7%",
    },
  ];

  const regionalData = [
    {
      region: "North America",
      users: "18.5K",
      revenue: "$6.2M",
      growth: "+22%",
    },
    { region: "Europe", users: "15.2K", revenue: "$3.8M", growth: "+28%" },
    {
      region: "Asia Pacific",
      users: "10.8K",
      revenue: "$1.5M",
      growth: "+42%",
    },
    {
      region: "Latin America",
      users: "2.5K",
      revenue: "$380K",
      growth: "+35%",
    },
    {
      region: "Middle East & Africa",
      users: "1.2K",
      revenue: "$220K",
      growth: "+48%",
    },
  ];

  const categoryMetrics = [
    { category: "Infrastructure", products: 8, users: "22K", revenue: "$7.5M" },
    { category: "Security", products: 6, users: "18K", revenue: "$3.2M" },
    { category: "Analytics", products: 5, users: "8K", revenue: "$1.8M" },
    { category: "AI/ML", products: 4, users: "3K", revenue: "$450K" },
    { category: "DevOps", products: 3, users: "2K", revenue: "$280K" },
  ];

  return (
    <section className="min-h-screen bg-[#181824] pt-36 pb-20">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-[780px] mx-auto mb-12"
        >
          <span className="pill-tag inline-block mb-5">Telemetry</span>
          <h1 className="font-display text-[44px] sm:text-[64px] lg:text-[74px] font-semibold leading-[0.98] tracking-[-0.02em] text-white mb-5">
            Project <span className="text-[#ff4a36]">Metrics</span>
          </h1>
          <p className="text-[#8e8da0] text-[16px] md:text-[18px] leading-[1.45]">
            Comprehensive analytics and performance metrics across all our
            products
          </p>
        </motion.div>

        {/* Period Filter */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {periods.map((period) => (
            <button
              key={period}
              type="button"
              onClick={() => setSelectedPeriod(period)}
              className={`px-5 py-2.5 rounded-[100px] text-[14px] font-medium transition-colors ${
                selectedPeriod === period
                  ? "bg-[#ff4a36] text-white"
                  : "bg-[#26253b] text-[#8e8da0] hover:text-white"
              }`}
            >
              {period}
            </button>
          ))}
        </motion.div>

        {/* Overall Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {overallMetrics.map((metric, index) => (
            <div key={index} className="bg-[#26253b] rounded-[20px] p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 bg-[#181824] rounded-[12px] flex items-center justify-center text-white">
                  {metric.icon}
                </div>
                <span className="px-2.5 py-0.5 bg-[#181824] text-[#ff4a36] text-[12px] font-medium rounded-[100px]">
                  {metric.change}
                </span>
              </div>
              <div className="font-accent-numeral text-[48px] text-white mb-1">
                {metric.value}
              </div>
              <div className="text-[#8e8da0] text-[13px]">{metric.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Product Performance Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-[30px] font-semibold text-white mb-6">
            Product Performance
          </h2>
          <div className="bg-[#26253b] rounded-[20px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#000000]/40">
                  <tr>
                    <th className="px-6 py-4 text-left text-[#8e8da0] font-medium text-[13px]">
                      Product
                    </th>
                    <th className="px-6 py-4 text-left text-[#8e8da0] font-medium text-[13px]">
                      Category
                    </th>
                    <th className="px-6 py-4 text-right text-[#8e8da0] font-medium text-[13px]">
                      Users
                    </th>
                    <th className="px-6 py-4 text-right text-[#8e8da0] font-medium text-[13px]">
                      Revenue
                    </th>
                    <th className="px-6 py-4 text-right text-[#8e8da0] font-medium text-[13px]">
                      Growth
                    </th>
                    <th className="px-6 py-4 text-right text-[#8e8da0] font-medium text-[13px]">
                      Satisfaction
                    </th>
                    <th className="px-6 py-4 text-right text-[#8e8da0] font-medium text-[13px]">
                      Uptime
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#181824]">
                  {productPerformance.map((product, index) => (
                    <tr
                      key={index}
                      className="hover:bg-[#181824]/40 transition-colors"
                    >
                      <td className="px-6 py-4 text-white font-medium text-[15px]">
                        {product.name}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-[#181824] text-[#8e8da0] text-[12px] rounded-[100px]">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-[#c4c4c8] text-[14px]">
                        {product.users}
                      </td>
                      <td className="px-6 py-4 text-right text-[#c4c4c8] text-[14px]">
                        {product.revenue}
                      </td>
                      <td className="px-6 py-4 text-right text-[#ff4a36] font-medium text-[14px]">
                        {product.growth}
                      </td>
                      <td className="px-6 py-4 text-right text-[#c4c4c8] text-[14px]">
                        {product.satisfaction}
                      </td>
                      <td className="px-6 py-4 text-right text-[#c4c4c8] text-[14px]">
                        {product.uptime}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Regional Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-[30px] font-semibold text-white mb-6">
            Regional Distribution
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {regionalData.map((region, index) => (
              <div key={index} className="bg-[#26253b] rounded-[20px] p-6">
                <div className="flex items-center gap-3 mb-4">
                  <FiGlobe className="w-5 h-5 text-[#ff4a36]" />
                  <h3 className="font-display text-[20px] font-semibold text-white">
                    {region.region}
                  </h3>
                </div>
                <div className="space-y-2.5 text-[14px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[#8e8da0]">Users</span>
                    <span className="text-white font-medium">
                      {region.users}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#8e8da0]">Revenue</span>
                    <span className="text-white font-medium">
                      {region.revenue}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#8e8da0]">Growth</span>
                    <span className="text-[#ff4a36] font-medium">
                      {region.growth}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="font-display text-[30px] font-semibold text-white mb-6">
            Category Breakdown
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {categoryMetrics.map((category, index) => (
              <div
                key={index}
                className="bg-[#26253b] rounded-[20px] p-6 text-center"
              >
                <h3 className="font-display text-[18px] font-semibold text-white mb-4">
                  {category.category}
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="font-accent-numeral text-[42px] text-white">
                      {category.products}
                    </div>
                    <div className="text-[#8e8da0] text-[12px]">Products</div>
                  </div>
                  <div className="pt-3 border-t border-[#181824]">
                    <div className="text-[12px] text-[#696f81]">Users</div>
                    <div className="text-white text-[14px] font-medium">
                      {category.users}
                    </div>
                  </div>
                  <div>
                    <div className="text-[12px] text-[#696f81]">Revenue</div>
                    <div className="text-white text-[14px] font-medium">
                      {category.revenue}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Key Insights */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#26253b] rounded-[20px] p-10 md:p-12"
        >
          <h2 className="font-display text-[30px] font-semibold text-white text-center mb-10">
            Key Insights
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <FiTrendingUp className="w-6 h-6" />,
                title: "Strong Growth",
                description: "25% YoY revenue growth across all products",
              },
              {
                icon: <FiActivity className="w-6 h-6" />,
                title: "High Engagement",
                description: "98% average customer satisfaction rate",
              },
              {
                icon: <FiZap className="w-6 h-6" />,
                title: "Reliable Performance",
                description: "99.9% average uptime across all services",
              },
            ].map((insight, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-[#181824] rounded-[14px] flex items-center justify-center text-[#ff4a36] mx-auto mb-4">
                  {insight.icon}
                </div>
                <h3 className="font-display text-[20px] font-semibold text-white mb-2">
                  {insight.title}
                </h3>
                <p className="text-[#8e8da0] text-[14px]">{insight.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
