// One visual scene per feature id. Each chapter lives in its own file.
import { CUSTOMER } from "./scenes-customer.js";
import { RIDER } from "./scenes-rider.js";
import { WEBSITE } from "./scenes-website.js";
import { CONTROL } from "./scenes-control.js";

export const SCENES = Object.freeze({ ...CUSTOMER, ...RIDER, ...WEBSITE, ...CONTROL });
