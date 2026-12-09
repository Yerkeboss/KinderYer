import React, { useState } from 'react';
import './Consultation.css';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload, faFilePdf, faCheckCircle, faUsers, faCalendarAlt, faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import useSEO from '../../hooks/useSEO';

// PDF previews
import Pdf1Preview from './pdf1_preview.jpg';
import Pdf2Preview from './pdf2_preview.jpg';
import Pdf3Preview from './pdf3_preview.jpg';

// PDF files
import Pdf1 from './WhatsApp Scan 2026-12-08 at 15.06.54.pdf';
import Pdf2 from './WhatsApp Scan 2026-12-08 at 15.07.35.pdf';
import Pdf3 from './WhatsApp Scan 2026-12-08 at 15.08.01.pdf';

// Activity 1 — 02.10 Жеке жұмыс
import Act1_1 from './act1_1.jpg';

// Activity 2 — 14.10 Фигуралардың жұбын табу
import Act2_1 from './act2_1.jpg';
import Act2_2 from './act2_2.jpg';
import Act2_3 from './act2_3.jpg';
import Act2_4 from './act2_4.jpg';

// Activity 3 — 28.10 Түстерді ажырату
import Act3_1 from './act3_1.jpg';
import Act3_2 from './act3_2.jpg';
import Act3_3 from './act3_3.jpg';
import Act3_4 from './act3_4.jpg';

// Activity 4 — 04.11 Құрастыру жұмыстары
import Act4_1 from './act4_1.jpg';
import Act4_2 from './act4_2.jpg';
import Act4_3 from './act4_3.jpg';
import Act4_4 from './act4_4.jpg';
import Act4_5 from './act4_5.jpg';

// Activity 5 — 19.11 Топтық жұмыс
import Act5_1 from './act5_1.jpg';
import Act5_2 from './act5_2.jpg';
import Act5_3 from './act5_3.jpg';
import Act5_4 from './act5_4.jpg';

const documents = [
    { id: 1, preview: Pdf1Preview, file: Pdf1, titleKey: 'consult-doc1-title' },
    { id: 2, preview: Pdf2Preview, file: Pdf2, titleKey: 'consult-doc2-title' },
    { id: 3, preview: Pdf3Preview, file: Pdf3, titleKey: 'consult-doc3-title' },
];

const activities = [
    { id: 1, date: '02.10.2026', titleKey: 'consult-act1-title', descKey: 'consult-act1-desc', photos: [Act1_1] },
    { id: 2, date: '14.10.2026', titleKey: 'consult-act2-title', descKey: 'consult-act2-desc', photos: [Act2_1, Act2_2, Act2_3, Act2_4] },
    { id: 3, date: '28.10.2026', titleKey: 'consult-act3-title', descKey: 'consult-act3-desc', photos: [Act3_1, Act3_2, Act3_3, Act3_4] },
    { id: 4, date: '04.11.2026', titleKey: 'consult-act4-title', descKey: 'consult-act4-desc', photos: [Act4_1, Act4_2, Act4_3, Act4_4, Act4_5] },
    { id: 5, date: '19.11.2026', titleKey: 'consult-act5-title', descKey: 'consult-act5-desc', photos: [Act5_1, Act5_2, Act5_3, Act5_4] },
];

function Consultation() {
    const { t } = useTranslation();
    const [lightboxImg, setLightboxImg] = useState(null);
    useSEO('Консультативтік пункт', t('consultation-meta-description'));

    return (
        <div className="consultation-page">
            <header className="height-75">
                <div className="container h-100 d-flex flex-column align-items-center justify-content-center text-light">
                    <h1 className="text-center fw-semibold">Консультативтік пункт</h1>
                </div>
            </header>

            {/* Intro section */}
            <div className="bg-body-tertiary py-5">
                <div className="container">
                    <h2 className="consultation-section-title mb-3">
                        <FontAwesomeIcon icon={faInfoCircle} className="me-2 text-danger" />
                        {t('consultation-intro-title')}
                    </h2>
                    <p className="consultation-intro-text">{t('consultation-intro-p1')}</p>
                    <p className="consultation-intro-text">{t('consultation-intro-p2')}</p>

                    <div className="row g-4 mt-2">
                        {/* Goals */}
                        <div className="col-md-6">
                            <div className="consultation-info-card h-100">
                                <h3 className="consultation-info-card-title">
                                    <FontAwesomeIcon icon={faCheckCircle} className="me-2 text-danger" />
                                    {t('consultation-goals-title')}
                                </h3>
                                <ul className="consultation-goals-list">
                                    <li>{t('consultation-goal1')}</li>
                                    <li>{t('consultation-goal2')}</li>
                                    <li>{t('consultation-goal3')}</li>
                                    <li>{t('consultation-goal4')}</li>
                                </ul>
                            </div>
                        </div>

                        {/* Specialists + Schedule */}
                        <div className="col-md-6 d-flex flex-column gap-4">
                            <div className="consultation-info-card">
                                <h3 className="consultation-info-card-title">
                                    <FontAwesomeIcon icon={faUsers} className="me-2 text-danger" />
                                    {t('consultation-specialists-title')}
                                </h3>
                                <div className="consultation-specialists">
                                    <span className="consultation-badge">{t('consultation-specialist1')}</span>
                                    <span className="consultation-badge">{t('consultation-specialist2')}</span>
                                    <span className="consultation-badge">{t('consultation-specialist3')}</span>
                                </div>
                                <p className="consultation-free-note mt-3 mb-0">
                                    <FontAwesomeIcon icon={faCheckCircle} className="me-1 text-success" />
                                    {t('consultation-free')}
                                </p>
                            </div>

                            <div className="consultation-info-card">
                                <h3 className="consultation-info-card-title">
                                    <FontAwesomeIcon icon={faCalendarAlt} className="me-2 text-danger" />
                                    {t('consultation-schedule-title')}
                                </h3>
                                <table className="consultation-schedule-table">
                                    <tbody>
                                        <tr>
                                            <td className="schedule-day">{t('consultation-schedule-day1')}</td>
                                            <td className="schedule-time">{t('consultation-schedule-time')}</td>
                                            <td>{t('consultation-schedule-topic1')}</td>
                                        </tr>
                                        <tr>
                                            <td className="schedule-day">{t('consultation-schedule-day2')}</td>
                                            <td className="schedule-time">{t('consultation-schedule-time')}</td>
                                            <td>{t('consultation-schedule-topic2')}</td>
                                        </tr>
                                        <tr>
                                            <td className="schedule-day">{t('consultation-schedule-day3')}</td>
                                            <td className="schedule-time">{t('consultation-schedule-time')}</td>
                                            <td>{t('consultation-schedule-topic3')}</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Documents section */}
            <div className="py-5">
                <div className="container">
                    <h2 className="consultation-section-title mb-4">{t('consultation-documents')}</h2>
                    <div className="row g-4">
                        {documents.map((doc) => (
                            <div key={doc.id} className="col-md-4">
                                <div className="consultation-doc-card h-100">
                                    <div className="consultation-doc-preview" onClick={() => setLightboxImg(doc.preview)}>
                                        <img
                                            src={doc.preview}
                                            alt={t(doc.titleKey)}
                                            className="consultation-doc-img"
                                        />
                                        <div className="consultation-doc-overlay">
                                            <FontAwesomeIcon icon={faFilePdf} size="2x" />
                                        </div>
                                    </div>
                                    <div className="consultation-doc-footer">
                                        <p className="consultation-doc-title">{t(doc.titleKey)}</p>
                                        <a href={doc.file} download className="btn btn-danger w-100">
                                            <FontAwesomeIcon icon={faDownload} className="me-2" />
                                            {t('consultation-download')}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Activities section */}
            <div className="bg-body-tertiary py-5">
                <div className="container">
                    <h2 className="consultation-section-title mb-4">{t('consultation-activities')}</h2>
                    <div className="row g-4">
                        {activities.map((activity) => (
                            <div key={activity.id} className="col-12">
                                <div className="consultation-activity-card">
                                    <div className="consultation-activity-header">
                                        <span className="consultation-activity-date">{activity.date}</span>
                                        <h3 className="consultation-activity-title">{t(activity.titleKey)}</h3>
                                    </div>
                                    <p className="consultation-activity-desc">{t(activity.descKey)}</p>
                                    <div className="consultation-photo-grid">
                                        {activity.photos.map((photo, idx) => (
                                            <img
                                                key={idx}
                                                src={photo}
                                                alt={`${t(activity.titleKey)} ${idx + 1}`}
                                                className="consultation-photo-thumb"
                                                onClick={() => setLightboxImg(photo)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Lightbox */}
            {lightboxImg && (
                <div className="lightbox-overlay" onClick={() => setLightboxImg(null)}>
                    <button className="lightbox-close" onClick={() => setLightboxImg(null)}>&#x2715;</button>
                    <img
                        src={lightboxImg}
                        alt=""
                        className="lightbox-img"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );
}

export default Consultation;
