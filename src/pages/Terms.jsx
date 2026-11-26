import { useEffect } from 'react';
import { motion } from 'motion/react';
import usePageMeta from '../hooks/usePageMeta';
import { Scale, AlertCircle, FileText, ShieldAlert } from 'lucide-react';

export default function Terms() {
    usePageMeta('Terms of Service | Al Mahasin LLC');
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="w-full min-h-screen bg-blue-50/10 pt-28 pb-28 px-4 sm:px-6 lg:px-8 relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(219,234,254,0.3),transparent_600px)] pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.215, 0.610, 0.355, 1] }}
                    className="bg-white/80 backdrop-blur-sm border border-blue-100/60 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-[0_4px_20px_rgba(37,99,235,0.02)] relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-blue-600 to-indigo-600" />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="flex flex-col gap-3 border-b border-blue-100/50 pb-8 mb-8"
                    >
                        <motion.div
                            initial={{ scale: 0.8, rotate: -10 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 400 }}
                            className="p-3 bg-blue-50 text-blue-600 rounded-2xl w-fit border border-blue-200/50"
                        >
                            <Scale size={28} />
                        </motion.div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mt-2">
                            Terms & Conditions
                        </h1>
                        <p className="text-xs font-semibold text-blue-500 uppercase tracking-wider">
                            Last Updated: June 2026
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="space-y-8 text-sm sm:text-base text-gray-600 leading-relaxed font-medium"
                    >
                        <motion.section
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="space-y-3"
                        >
                            <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
                                <span className="w-1.5 h-5 bg-blue-600 rounded-full" />
                                1. Acceptance of Terms
                            </h2>
                            <p>
                                By accessing this platform and submitting your tracking data to Hire Bay Pvt Ltd, you declare full compliance with these terms. If you do not authorize these corporate operational guidelines, you must cease input registration instantly.
                            </p>
                        </motion.section>

                        <motion.section
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="space-y-3"
                        >
                            <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
                                <span className="w-1.5 h-5 bg-blue-600 rounded-full" />
                                2. Service Provisions & Scope
                            </h2>
                            <p>
                                Hire Bay Pvt Ltd provides structural assistance across candidate screening pipelines, international student mapping parameters, and immigration guidance files. While we execute absolute data compliance checkpoints, final employment selections, visa approvals, and admission validations rest strictly with respective corporate employers, overseas embassies, and international university bodies.
                            </p>
                        </motion.section>

                        <motion.section
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.4 }}
                            className="space-y-3"
                        >
                            <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
                                <span className="w-1.5 h-5 bg-blue-600 rounded-full" />
                                3. User Authenticity Mandate
                            </h2>
                            <p>
                                Candidates must ensure that all submitted documentation assets, past work histories, experience letters, and identity sheets are completely authentic. Submitting forged assets or malicious attributes will lead to instant termination of service processing pipelines and reporting to statutory enforcement authorities.
                            </p>
                        </motion.section>

                        <motion.section
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.5 }}
                            className="space-y-3"
                        >
                            <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
                                <span className="w-1.5 h-5 bg-blue-600 rounded-full" />
                                4. Limitation of Liability
                            </h2>
                            <p>
                                Hire Bay Pvt Ltd is not liable for operational rejections, financial delays, scheduling disruptions, or university position structural updates that lie outside our direct administrative processing frameworks.
                            </p>
                        </motion.section>

                        <motion.section
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.6 }}
                            className="space-y-3"
                        >
                            <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
                                <span className="w-1.5 h-5 bg-blue-600 rounded-full" />
                                5. Governing Law
                            </h2>
                            <p>
                                These corporate parameters and operation modules are governed by and constructed under the direct judicial framework of Maharashtra, India, with absolute execution rights assigned to courts situated in Mumbai/Thane jurisdictions.
                            </p>
                        </motion.section>
                    </motion.div>
                </motion.div>
            </div>
        </main>
    );
}