import WelcomeScene from './WelcomeScene';
import PalaceEntranceScene from './PalaceEntranceScene';
import InvitationScene from './InvitationScene';
import WeddingDetailsScene from './WeddingDetailsScene';
import VenueScene from './VenueScene';
import CoupleScene from './CoupleScene';
import SaveTheDateScene from './SaveTheDateScene';
import ClosingScene from './ClosingScene';

/** Scene order. `timingKey` maps to weddingConfig.timing. */
export const SCENES = [
  { key: 'welcome', title: 'Welcome', timingKey: 'welcome', Component: WelcomeScene },
  { key: 'entrance', title: 'Royal Entrance', timingKey: 'entrance', Component: PalaceEntranceScene },
  { key: 'invitation', title: 'Invitation', timingKey: 'invitation', Component: InvitationScene },
  { key: 'details', title: 'Wedding Details', timingKey: 'details', Component: WeddingDetailsScene },
  { key: 'venue', title: 'Venue', timingKey: 'venue', Component: VenueScene },
  { key: 'couple', title: 'The Couple', timingKey: 'couple', Component: CoupleScene },
  { key: 'save-the-date', title: 'Save the Date', timingKey: 'saveTheDate', Component: SaveTheDateScene },
  { key: 'closing', title: 'Thank You', timingKey: 'closing', Component: ClosingScene },
];
