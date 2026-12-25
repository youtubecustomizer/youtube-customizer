// Free-only release: no billing, network checks, paid grants or checkout.
const denied=status=>({pro:false,status,until:0});
async function rights(){return denied("coming_soon")}
async function billing(){return denied("coming_soon")}
