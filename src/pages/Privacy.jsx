import { useEffect } from 'react';
import { motion } from 'motion/react';
import usePageMeta from '../hooks/usePageMeta';
import { Shield, Eye, Lock, FileText } from 'lucide-react';

export default function Privacy() {
    usePageMeta('Privacy Policy | Al Mahasin LLC');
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
                            <Shield size={28} />
                        </motion.div>
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mt-2">
                            Privacy Policy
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
                                1. Information We Collect
                            </h2>
                            <p>
                                At Hire Bay Pvt Ltd, we collect personal information necessary to deliver domestic recruitment, international staffing, visa assistance, and study abroad consulting services. This data includes your name, contact information, academic transcripts, professional resumes, passport numbers, identification certificates, and financial documentation required for visa processes.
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
                                2. How We Use Your Data
                            </h2>
                            <p>
                                The information collected is strictly utilized to process your employment applications, verify academic profiles for global universities, execute identity evaluations, evaluate work criteria coordinates, and manage regulatory immigration pipelines. We also map coordinates to process service updates and coordinate communication lines.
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
                                3. Data Sharing & Disclosure
                            </h2>
                            <p>
                                Your data is shared exclusively with verified entities involved directly in your career progression. This includes potential corporate employers, accredited international educational institutions, authorized visa processing centers, and statutory regulatory authorities. We do not rent, trade, or sell your private tracking records to third-party commercial marketing firms.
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
                                4. Security Frameworks
                            </h2>
                            <p>
                                We enforce comprehensive structural data security architectures to protect your documents. All sensitive identity payloads, passport sheets, and financial inputs are encrypted during transit and operational storage. Access controls are limited strictly to authorized background screening officers.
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
                                5. Your Legal Rights
                            </h2>
                            <p>
                                You retain absolute rights to request verification profiles of your stored attributes, modify outdated resume assets, or demand deletion of secondary profile nodes, subject to local statutory guidelines or immigration tracking preservation regulations.
                            </p>
                        </motion.section>
                    </motion.div>
                </motion.div>
            </div>
        </main>
    );
}