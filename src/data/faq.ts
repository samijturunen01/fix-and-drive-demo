/**
 * Frequently asked questions – every answer is a verified fact from fixdrive.fi, the Google
 * Business Profile or the company's own Facebook posts (docs/CONTENT_SOURCES.md).
 * Pure data: also read by src/routes.ts for FAQ structured data.
 */
export interface Faq {
  question: string
  answer: string
}

export const WORKSHOP_FAQ: readonly Faq[] = [
  {
    question: 'Mitä korjaustyö maksaa?',
    answer: 'Huollot ja korjaukset maksavat 60 € tunnilta, ja hinta sisältää arvonlisäveron 25,5 %. Soita tai laita viesti ja kysy tarjous omaan työhösi.',
  },
  {
    question: 'Milloin korjaamo palvelee?',
    answer: 'Arkisin klo 16⁠–⁠21 ja viikonloppuisin kellon ympäri. Toimintamme ajoittuu iltoihin ja viikonloppuihin, joten auton voi tuoda päivätöiden jälkeen.',
  },
  {
    question: 'Voitteko hakea auton?',
    answer: 'Kyllä. Noutopalvelu maksaa Kontiolahdella 10 €, Lehmossa 15 € ja Joensuussa 20 €. Sovi nouto samalla, kun varaat ajan.',
  },
  {
    question: 'Viettekö auton katsastukseen?',
    answer: 'Kyllä. Auton katsastus maksaa 65 € ja uusintakatsastus 35 €. Hintaan sisältyvät katsastus ja auton käyttö katsastusasemalla.',
  },
  {
    question: 'Paljonko vikakoodien luku maksaa?',
    answer: 'Vikakoodien luku maksaa 20 €. Kerromme samalla, mitä koodit tarkoittavat ja mitä korjaus vaatisi.',
  },
  {
    question: 'Vaihdatteko öljyt kaikkiin merkkeihin?',
    answer: 'Kyllä, öljynvaihdot tehdään kaikkiin automerkkeihin. Öljynvaihdon hinta on 82⁠–⁠107 € öljylaadun mukaan, katso tarkemmat hinnat hinnastosta.',
  },
]

export const TYRE_FAQ: readonly Faq[] = [
  {
    question: 'Mitä renkaanvaihto maksaa?',
    answer: 'Valmiiksi vanteilla olevan rengassarjan alle asennus maksaa 30 €. Jos ostat renkaat meiltä tai teetät muun rengastyön, alle asennus maksaa 15 €.',
  },
  {
    question: 'Myyttekö uusia renkaita?',
    answer: 'Kyllä. Myymme renkaat alle asennettuna, esimerkiksi Hankook-, Kumho- ja Triangle-renkaita. Valikoimassa on paljon muitakin kokoja ja merkkejä kuin esitteissä – kysy tarjous omaan kokoosi.',
  },
  {
    question: 'Asennatteko renkaat vanteille?',
    answer: 'Kyllä. Renkaan asennus vanteelle ja tasapainotus maksaa vanteen koon mukaan 14⁠–⁠20 € kappaleelta. Pelkkä tasapainotus maksaa 7 € kappaleelta.',
  },
]
