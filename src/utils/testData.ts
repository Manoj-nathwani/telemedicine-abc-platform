import { fakerFR as faker } from '@faker-js/faker'

const COMMON_SYMPTOMS = [
  'fever for 2 days with worsening stomach pains',
  'dry cough for a week and difficulty breathing at night',
  'severe joint pain and headaches for 3 days',
  'dizziness and vomiting since yesterday morning',
  'chest pain and shortness of breath for past 2 days',
  'severe back pain and cannot move properly since 3 days',
  'high fever and body aches since yesterday',
  'severe abdominal pain and nausea for 4 days',
  'persistent headache and neck pain for a week',
  'severe sore throat and difficulty swallowing for 3 days',
  'skin rash and itching all over body since 2 days',
  'ear pain and hearing difficulty since yesterday',
  'severe tooth pain and swollen face for 4 days',
  'blurred vision and severe headache since morning',
  'difficulty walking due to knee pain for past week',
  'severe stomach cramps and diarrhea since 2 days',
  'continuous coughing with blood since yesterday',
  'severe menstrual pain and bleeding for 5 days',
  'difficulty breathing and chest tightness since morning',
  'severe lower back pain and numbness in legs for 3 days',
  'fever with chills and body weakness since yesterday',
  'severe joint pain and swelling for past week'
]

export function generateFakeConsultationRequest() {
  const firstName = faker.person.firstName()
  const lastName = faker.person.lastName()
  const phoneNumber = faker.phone.number()
  const dob = faker.date.birthdate({ min: 18, max: 70, mode: 'age' })
  const dobFormatted = dob.toLocaleDateString('en-GB') // DD/MM/YYYY format
  const location = faker.location.city()
  const symptom = faker.helpers.arrayElement(COMMON_SYMPTOMS)

  return {
    phoneNumber,
    content: `Hi, I am ${firstName} ${lastName} from ${location}, born ${dobFormatted}. I have ${symptom}.`,
  }
}

