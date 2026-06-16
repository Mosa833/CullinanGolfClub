const WIX = "https://static.wixstatic.com/media";

export const IMG = {
  hero: `${WIX}/a90439_48ea5a0397074de0886915627ac159be~mv2.jpg/v1/fill/w_1920,h_1371,al_c,q_90,enc_avif,quality_auto/a90439_48ea5a0397074de0886915627ac159be~mv2.jpg`,
  courseMap: `${WIX}/a90439_3076e6e9071e4c9ca0daf416264a7685~mv2.png/v1/fill/w_1200,h_1166,al_c,q_90,enc_avif,quality_auto/CGC%20Combined%20V2.png`,
  monday: `${WIX}/eff509_4471d6fd6bdf4166a2372182a2d186d8~mv2.jpg/v1/fill/w_800,h_600,al_c,q_85,enc_avif,quality_auto/IMG_E3656_JPG.jpg`,
  sunday: `${WIX}/eff509_36b3476dfdc147c8988593defdcfa2ae~mv2_d_5184_3456_s_4_2.jpg/v1/fill/w_800,h_600,al_c,q_85,enc_avif,quality_auto/IMG_0217_JPG.jpg`,
  senior: `${WIX}/2561e9cfb2cbfd745b2ad32dffaa47fa.jpg/v1/fill/w_800,h_600,al_c,q_85,enc_avif,quality_auto/Senior%20Golfers.jpg`,
  cafe: `${WIX}/eff509_e234994aaba447b8a7576e847748b599~mv2_d_5184_3456_s_4_2.jpg/v1/fill/w_900,h_900,al_c,q_85,enc_avif,quality_auto/IMG_0244_JPG.jpg`,
  golfDays: `${WIX}/eff509_9855f9cbf0cc4dee8d8727c0d4a2b656~mv2_d_2048_2048_s_2.jpg/v1/fill/w_1200,h_600,al_c,q_85,enc_avif,quality_auto/eff509_9855f9cbf0cc4dee8d8727c0d4a2b656~mv2_d_2048_2048_s_2.jpg`,
  occasions: `${WIX}/eff509_92fb3377350947d3a78bbd0bf799bfa5~mv2.jpg/v1/fill/w_1200,h_600,al_c,q_85,enc_avif,quality_auto/eff509_92fb3377350947d3a78bbd0bf799bfa5~mv2.jpg`,
  bar: `${WIX}/a90439_ac7e630d4f6a422ba1c011ce553dc514~mv2.jpg/v1/fill/w_1905,h_596,al_c,q_85,enc_avif,quality_auto/a90439_ac7e630d4f6a422ba1c011ce553dc514~mv2.jpg`,
  shop1: `${WIX}/a90439_e89b31e4459d4c9988ba9963a718cec2~mv2.jpg/v1/fill/w_900,h_600,al_c,q_85,enc_avif,quality_auto/a90439_e89b31e4459d4c9988ba9963a718cec2~mv2.jpg`,
  shop2: `${WIX}/a90439_762396a32f974a48bedea7ad1fffff03~mv2.jpg/v1/fill/w_900,h_600,al_c,q_85,enc_avif,quality_auto/a90439_762396a32f974a48bedea7ad1fffff03~mv2.jpg`,
  shop3: `${WIX}/a90439_1b59599e2c2b4d9eae5bfe4b7e169189~mv2.jpg/v1/fill/w_900,h_600,al_c,q_85,enc_avif,quality_auto/a90439_1b59599e2c2b4d9eae5bfe4b7e169189~mv2.jpg`,
  cullinanTown: `${WIX}/0a1b91b965d01bc858fbf83a0916770f.png/v1/fill/w_1600,h_400,al_c,q_90,enc_avif,quality_auto/0a1b91b965d01bc858fbf83a0916770f.png`,
};

export const MAIL = (subject: string) =>
  `mailto:cullinangolfclub@worldonline.co.za?subject=${encodeURIComponent(subject)}`;
