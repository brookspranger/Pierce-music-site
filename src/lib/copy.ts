export const LINKS = {
  youtubeVideo: "https://youtu.be/xKGzWkyG3wg",
  youtubeChannel: "https://www.youtube.com/@alrightpierce",
  appleTrack: "https://music.apple.com/us/album/boil-my-blood/6837019569?i=6837019570",
  appleArtist: "https://music.apple.com/us/artist/pierce/1633499198",
  bandSite: "https://www.pierceandthepurplemoon.com/",
  facebook: "https://www.facebook.com/PierceandthePurpleMoon/",
  instagram: "https://www.instagram.com/alrightpierce",
  wavMaster: "https://drive.google.com/file/d/1vtU3arB0DH6weayaOiRKwc4OlMOPQNNG/view?usp=drivesdk",
  loveBucketInstagram: "https://www.instagram.com/lovebucketmusic",
  loveBucketVideo: "https://youtu.be/IqTDPGGfn_8",
  purpleMoonApple: "https://music.apple.com/us/artist/pierce-and-the-purple-moon/1689622038",
} as const;

export const GREEN_LUNG =
  "Green Lung Records is a recording studio founded by Pierce in Nashville in 2026, focusing on the human aspects of music and the pursuit of well-crafted art.";

export const SITE_DOMAIN = "makemusicmakelove.com";

export const PRESS_CONTACT = {
  name: "Pierce Baczynski",
  phoneDisplay: "260-993-2536",
  phoneTel: "tel:+12609932536",
} as const;

export const BIO_30 =
  'Pierce is a Nashville singer-songwriter from northeast Indiana who leads Love Bucket. He formerly fronted Pierce and the Purple Moon. His self-produced single "Boil My Blood" is out now.';

export const BIO_SHORT =
  'Pierce is a singer-songwriter raised in northeast Indiana who moved to the Houston area at 22, chasing a bigger music scene. He now lives in Nashville, Tennessee, where he leads Love Bucket, an original blues, soul, and rock \'n\' roll band. Love Bucket toured Texas in April and November 2026, playing Dan Electro\'s in Houston and The Alley at ShyKatZ in Galveston, then headed back to Nashville to record. He formerly fronted the Houston roots-rock band Pierce and the Purple Moon, which has disbanded. That band mixed roots-rock with soulful, cosmic Americana, and its live sets dug into Howlin\' Wolf\'s "Smokestack Lightnin\'" and "Spoonful." His self-produced solo single, "Boil My Blood" (3:50), came out on 13 November 2026, with the same blues roots as his 2022 EP The Slide Session.';

export const BIO_FULL = [
  "Born and raised in northeast Indiana, Pierce knew early that he wanted more from life than the cornfields he was put to work in at 13. He was singing before he could read and wrote his first album before he could play an instrument. As soon as a piano came into the house he picked it up quickly. At 22 he moved to the Houston area to find a bigger music scene. He now lives in Nashville, Tennessee.",
  'In Texas he became the frontman of Pierce and the Purple Moon, singing and playing guitar and keys. That Houston roots-rock band has disbanded. It blended roots-rock energy with soulful, cosmic Americana, and its live sets leaned into the blues with Howlin\' Wolf\'s "Smokestack Lightnin\'" and "Spoonful."',
  "In Nashville he leads Love Bucket, an original blues, soul, and rock 'n' roll band. Love Bucket toured Texas in April and November 2026, playing Dan Electro's in Houston and The Alley at ShyKatZ in Galveston, then headed back to Nashville to record.",
  'Pierce\'s recorded catalog includes the 2022 blues EP The Slide Session, the On Tape compilation recorded at Green Lung Studios in Nashville, and the 2026 soul single "The Rain" on Happy Frown Records.',
  'His solo single, "Boil My Blood," was released on 13 November 2026. He produced it himself. It\'s a 3:50 folk-blues song: Texas roots, blues grit, and folk storytelling, aimed at listeners of roots and blues radio.',
];

export function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
