import React, { type FC } from "react";
import { Button, Col, Row, Form } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { ConsultationSection, ConsultationLabel, ConsultationCheckbox } from './utils';
import { type ConsultationWithCalls, type ConsultationCallStatus } from '../consultations/types';
import { createConsultationCall } from 'wasp/client/operations';
import { format } from '../utils/dateTime';

// callStatusOptions will be created inside component to access translations

const FIELD_PAIRS: Array<[string, string]> = [
    ['chiefComplaint', 'reviewOfSystems'],
    ['pastMedicalHistory', 'diagnosis'],
    ['labTests', 'prescriptions'],
    ['safetyNetting', 'followUp'],
];

type Props = {
    consultation: ConsultationWithCalls;
    onCallCreated: () => void;
};

export const ConsultationCallForm: FC<Props> = ({ consultation, onCallCreated }) => {
    const { t } = useTranslation();
    const [callStatus, setCallStatus] = React.useState<ConsultationCallStatus | null>(null);
    const [safeLocationChecked, setSafeLocationChecked] = React.useState(false);
    const [isSubmitting, setIsSubmitting] = React.useState(false);
    const [outcome, setOutcome] = React.useState({
        chiefComplaint: '',
        reviewOfSystems: '',
        pastMedicalHistory: '',
        diagnosis: '',
        labTests: '',
        prescriptions: '',
        safetyNetting: '',
        followUp: '',
        additionalNotes: '',
    });

    const callStatusOptions: { id: ConsultationCallStatus; label: string }[] = [
        { id: 'patient_answered', label: t('consultationCall.patientAnswered') },
        { id: 'patient_no_answer', label: t('consultationCall.patientDidNotAnswer') },
        { id: 'clinician_did_not_call', label: t('consultationCall.clinicianDidNotCall') },
    ];

    if (callStatus === null) {
        return (
            <ConsultationSection className={`border border-primary rounded p-3 w-75 ${consultation.patient ? 'mt-3' : ''}`}>
                <ConsultationLabel text={t('consultationCall.phoneCall')} />
                <div className="d-flex flex-column gap-2">
                    {callStatusOptions.map(({ id, label }) => (
                        <ConsultationCheckbox
                            key={id}
                            label={label}
                            checked={callStatus === id}
                            onChange={() => setCallStatus(id)}
                        />
                    ))}
                </div>
            </ConsultationSection>
        )
    }

    const handleSubmit = async () => {
        if (!callStatus) return;

        setIsSubmitting(true);
        try {
            const confirmations: string[] = [];

            if (callStatus === 'patient_answered') {
                confirmations.push(t('consultationCall.patientAnswered'));

                if (consultation.patient) {
                    confirmations.push(t('consultationCall.patientIs', {
                        name: consultation.patient.name,
                        date: format(consultation.patient.dateOfBirth, { dateStyle: 'medium' })
                    }));
                }

                if (safeLocationChecked) {
                    confirmations.push(t('consultationCall.safeLocationConfirmed'));
                }
            }

            const callData: any = {
                consultationId: consultation.id,
                status: callStatus,
            };

            if (callStatus === 'patient_answered' && consultation.patient) {
                callData.patientId = consultation.patient.id;
            }

            if (confirmations.length > 0) {
                callData.confirmations = confirmations;
            }
            Object.entries(outcome).forEach(([key, value]) => {
                if (value) callData[key] = value;
            });

            await createConsultationCall(callData);

            setCallStatus(null);
            setSafeLocationChecked(false);
            setOutcome({
                chiefComplaint: '',
                reviewOfSystems: '',
                pastMedicalHistory: '',
                diagnosis: '',
                labTests: '',
                prescriptions: '',
                safetyNetting: '',
                followUp: '',
                additionalNotes: '',
            });
            onCallCreated();
        } catch (error) {
            console.error('Failed to create call:', error);
            alert(t('consultationCall.submitError'));
        } finally {
            setIsSubmitting(false);
        }
    };

    const renderStatusCheckbox = (label: string) => (
        <ConsultationCheckbox
            label={label}
            checked={true}
            onChange={() => setCallStatus(null)}
        />
    );

    const renderFieldPair = (field: string) => (
        <>
            <ConsultationLabel text={t(`consultationFields.${field}`)} />
            <Form.Control
                as="textarea"
                rows={4}
                className="border-primary-subtle shadow-none"
                value={outcome[field as keyof typeof outcome] || ''}
                onChange={(e) => setOutcome({ ...outcome, [field]: e.target.value })}
            />
        </>
    );

    const renderNotesAndSubmit = () => (
        <>
            <ConsultationSection>
                <ConsultationLabel text={t('consultationFields.additionalNotes')} />
                <Form.Control
                    as="textarea"
                    rows={4}
                    className="border-primary-subtle shadow-none"
                    value={outcome.additionalNotes}
                    onChange={(e) => setOutcome({ ...outcome, additionalNotes: e.target.value })}
                />
            </ConsultationSection>
            <ConsultationSection>
                <Button variant="primary" onClick={handleSubmit} disabled={isSubmitting}>
                    {isSubmitting ? t('consultationCall.submitting') : t('consultationCall.submit')}
                </Button>
            </ConsultationSection>
        </>
    );

    switch (callStatus) {
        case "patient_answered":
            return (
                <>
                    <ConsultationSection>
                        {renderStatusCheckbox(t('consultationCall.patientAnswered'))}
                        <ConsultationCheckbox
                            label={t('consultationCall.safeLocationConfirmed')}
                            checked={safeLocationChecked}
                            onChange={() => setSafeLocationChecked(!safeLocationChecked)}
                        />
                    </ConsultationSection>

                    {consultation.patient && safeLocationChecked && (
                        <>
                            <ConsultationSection>
                                {FIELD_PAIRS.map(([field1, field2], idx) => (
                                    <ConsultationSection key={idx} className="mb-4">
                                        <Row className="g-5">
                                            <Col md={6}>{renderFieldPair(field1)}</Col>
                                            <Col md={6}>{renderFieldPair(field2)}</Col>
                                        </Row>
                                    </ConsultationSection>
                                ))}
                            </ConsultationSection>
                            {renderNotesAndSubmit()}
                        </>
                    )}
                </>
            )
        case "patient_no_answer":
            return (
                <>
                    <ConsultationSection>{renderStatusCheckbox(t('consultationCall.patientDidNotAnswer'))}</ConsultationSection>
                    {renderNotesAndSubmit()}
                </>
            )
        case "clinician_did_not_call":
            return (
                <>
                    <ConsultationSection>{renderStatusCheckbox(t('consultationCall.clinicianDidNotCall'))}</ConsultationSection>
                    {renderNotesAndSubmit()}
                </>
            )
        default:
            return null;
    }

};
