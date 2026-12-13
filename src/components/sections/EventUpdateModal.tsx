
"use client";

import { useEffect, useState } from "react";

export function EventUpdateModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [showAnnouncement, setShowAnnouncement] = useState(false);

    useEffect(() => {
        const dismissed = sessionStorage.getItem("nesi-event-update-dismissed");

        if (!dismissed) {
            setIsOpen(true);
        }
    }, []);

    const closeModal = () => {
        setIsOpen(false);
        setShowAnnouncement(false);
        sessionStorage.setItem("nesi-event-update-dismissed", "true");
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">

                {/* Close Button */}
                <button
                    onClick={closeModal}
                    aria-label="Close announcement"
                    className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-2xl text-gray-600 shadow-md transition hover:bg-gray-100 hover:text-black"
                >
                    &times;
                </button>

                {!showAnnouncement ? (
                    /* Announcement Banner */
                    <div className="relative overflow-hidden bg-[#071C35] px-6 py-12 text-center text-white sm:px-12">
                        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#F5B942]">
                            Official Event Update
                        </p>

                        <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
                            THE COUNTDOWN
                            <br />
                            CONTINUES.
                        </h2>

                        <p className="mt-3 text-xl font-bold text-[#F5B942] sm:text-2xl">
                            NESI WEEK 2026 IS RESCHEDULED.
                        </p>

                        <div className="mx-auto my-7 h-1 w-16 rounded-full bg-[#F5B942]" />

                        <p className="text-lg font-extrabold sm:text-xl">
                            11-17 APRIL 2027
                        </p>

                        <p className="mt-2 text-sm font-medium text-gray-200 sm:text-base">
                            VELODROME, NATIONAL STADIUM, ABUJA, NIGERIA
                        </p>

                        <h3 className="mt-8 text-2xl font-bold">
                            POWERING THE FUTURE
                        </h3>

                        <p className="mt-2 text-sm text-gray-300">
                            A bigger vision. Stronger partnerships. Greater impact.
                        </p>

                        {/* <p className="mt-5 text-xs leading-relaxed text-gray-300">
                            Co-organised by NESI Platform Limited and the Federal Ministry of Power.
                        </p> */}

                        <button
                            onClick={() => setShowAnnouncement(true)}
                            className="mt-8 rounded-full bg-[#F5B942] px-8 py-3 font-bold text-[#071C35] transition hover:bg-white"
                        >
                            Read Full Announcement
                        </button>

                        {/* <p className="mt-6 text-xs text-gray-300">
                            info@nigeriaelectricityweek.com
                            <br />
                            www.nigeriaelectricityweek.com
                        </p> */}
                    </div>
                ) : (
                    /* Full Announcement */
                    <div className="px-6 py-10 sm:px-10">
                        <p className="text-xs font-bold uppercase tracking-widest text-[#C58A16]">
                            Important Announcement
                        </p>

                        <h2 className="mt-3 text-2xl font-extrabold text-[#071C35]">
                            NESI WEEK 2026 MOVES TO APRIL 2027
                        </h2>

                        <p className="mt-3 font-bold text-[#C58A16]">
                            Collaboration. Innovation. The Future of Nigeria's Power Sector.
                        </p>

                        <p className="mt-3 font-bold text-gray-800">
                            New Dates: 11–17 April 2027 | Abuja, Nigeria
                        </p>

                        <div className="mt-6 space-y-4 text-sm leading-7 text-gray-700">


                            <p>
                                NESI Platform Limited, convener of NESI WEEK (Nigeria
                                Electricity Week), has announced the rescheduling of the
                                2026 edition of the national electricity sector gathering
                                to <strong>11–17 April 2027.</strong>
                            </p>

                            <p>
                                The event, which was previously scheduled to take place
                                in December 2026, will now hold over seven days in Abuja,
                                with the Velodrome of the Moshood Abiola National Stadium
                                serving as its proposed venue.
                            </p>

                            <p>
                                The decision to move the event follows the need to allow
                                additional time for stakeholder coordination, institutional
                                engagement and broader participation across Nigeria's
                                electricity and energy ecosystem. The extended preparation
                                period is also expected to strengthen programme delivery
                                and create greater opportunities for government institutions,
                                industry operators, investors, technology companies,
                                development partners and other stakeholders to participate
                                meaningfully.
                            </p>

                            <p>
                                Speaking on the development, Dr. Obiorah Anthony,
                                Convener of NESI WEEK and Chief Executive Officer of
                                NESI Platform Limited, described the rescheduling as
                                an opportunity to build a more inclusive and impactful
                                platform for the sector.
                            </p>

                            <blockquote className="border-l-4 border-[#C58A16] pl-4 italic text-gray-600">
                                "NESI WEEK is conceived as more than an annual gathering.
                                It is a national platform for bringing together the
                                institutions, businesses, innovators, investors and
                                consumers who shape Nigeria's electricity future. We
                                believe that the additional preparation time will enable
                                us to deepen engagement, strengthen partnerships and
                                deliver an event that reflects the scale of opportunities
                                and challenges within the sector."
                            </blockquote>

                            <p>
                                Operating under the theme <strong>"Powering the Future,"</strong>
                                NESI WEEK will retain its seven-day programme architecture,
                                bringing together policy dialogue, industry exhibitions,
                                technology showcases, innovation, sports, consumer
                                engagement and industry recognition.
                            </p>

                            <p>
                                The programme will feature the <strong>NESI CEO & Policy Forum</strong>,
                                providing a high-level platform for discussions on electricity
                                sector reforms, investment, policy direction and market
                                development. The <strong>NESI Expo</strong> will showcase
                                products, technologies, infrastructure and services shaping
                                the future of electricity, while <strong>NESI TechFest</strong>
                                will provide a platform for emerging technologies and
                                practical solutions to sector challenges.
                            </p>

                            <p>
                                The <strong>NESI Innovation Challenge</strong> will spotlight
                                promising innovations and home-grown solutions addressing
                                critical issues across the electricity value chain. Through
                                <strong> NESI Games</strong>, the event will also use sports
                                to promote corporate engagement, teamwork and sustainability
                                within the energy ecosystem.
                            </p>

                            <p>
                                A dedicated consumer engagement initiative,
                                <strong> NESI 24 – Electricity Consumer Resolution Hub</strong>,
                                will provide an interface for electricity consumers to access
                                information, raise concerns and engage with relevant sector
                                stakeholders. The week will culminate in the
                                <strong> NESI Awards</strong>, recognising outstanding
                                contributions, leadership, innovation and excellence across
                                the Nigerian electricity industry.
                            </p>

                            <p>
                                NESI WEEK is designed to connect the different parts of the
                                electricity ecosystem on one platform, encouraging practical
                                conversations, new partnerships and solutions that can
                                contribute to a more reliable, efficient, accessible and
                                sustainable electricity market.
                            </p>

                            <p>
                                NESI Platform Limited reaffirmed its commitment to working
                                with the Federal Ministry of Power, relevant government
                                agencies, industry associations, electricity market
                                participants and development partners towards delivering
                                the event.
                            </p>

                            <p className="font-bold text-[#071C35]">
                                Please update your calendars: 11–17 April 2027, Abuja, Nigeria.
                            </p>

                            <p>
                                For enquiries:{" "}
                                <a
                                    href="mailto:info@nigeriaelectricityweek.com"
                                    className="font-semibold text-blue-700"
                                >
                                    info@nigeriaelectricityweek.com
                                </a>
                            </p>

                            <p className="font-bold text-[#071C35]">
                                NESI Platform Limited
                                <br />
                                Convener of NESI WEEK.
                            </p>
                        </div>

                        <button
                            onClick={closeModal}
                            className="mt-8 w-full rounded-full bg-[#071C35] px-6 py-3 font-bold text-white transition hover:bg-[#12385F]"
                        >
                            Close Announcement
                        </button>
                    </div>

                )}
            </div>
        </div >
    );
}
