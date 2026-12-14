import {SBServer} from "../../scripts/sb-server.module.js";
import MySweet from "../../scripts/mySweet.js";
// Improved Advance

let pend_roth = localStorage.getItem("pRoth")||0;

const uid = (new URLSearchParams(window.location.search)).get("uid");
const users_db = new SBServer(
    "https://hqqykvvumlgoudkikmlx.supabase.co",
    "users",
    "sb_publishable_WUK6FDzfwvMBMd50a4HHcw_VvV7uMDs"
); 

startUp();
async function startUp(){
{ 
    const [{roth}] = await users_db.get(`id=eq.${uid}&select=roth`);
    document.getElementById("roth-disp").innerHTML=`Roth: ${roth} P ${pend_roth}`;
};

let delta_click;
let on_out = false;
const AdLinks = [
    'https://uplcm.com/4/12012645',
    'https://uplcm.com/4/11571266',
    'https://uplcm.com/4/12490278',
    'https://uplcm.com/4/12490280',
    'https://uplcm.com/4/12490281'
];

const adBag = document.getElementById('ad-link');
setRandAd();

window.addEventListener('focus',async()=>{
    if(on_out){
        setRandAd();
        if(delta_click < new Date().getMinutes()) {
            pend_roth++;
            localStorage.setItem("pRoth",pend_roth);
            on_out = false;
            MySweet.toast(`+1 P`);

            if(pend_roth>59) {
                const [prev] = await users_db.get(`id=eq.${uid}&select=roth`);
                await users_db.patch(`id=eq.${uid}`,{
                    roth: prev.roth+1
                });

                pend_roth = 0;
                localStorage.setItem("pRoth",pend_roth);
            };
            // Display value
            const [{roth}] = await users_db.get(`id=eq.${uid}&select=roth`);
            document.getElementById("roth-disp").innerHTML=`Roth: ${roth} P ${pend_roth}`;
        } else {
            MySweet.toast("You came back too early. At least wait after 1 minute.");
            if(pend_roth > 1) {
                pend_roth--; // Deduction
                localStorage.setItem("pRoth",pend_roth);
            };
            on_out = false;
            // Display value
            const [{roth}] = await users_db.get(`id=eq.${uid}&select=roth`);
            document.getElementById("roth-disp").innerHTML=`Roth: ${roth} P ${pend_roth}`;
        };
    }
});

adBag.addEventListener('click',async()=> {
    delta_click = new Date().getMinutes();
    on_out = true;
});

function setRandAd() {
    const rand = Math.round( Math.random() * (AdLinks.length-1) );
    const rad = AdLinks[rand];
    adBag.href = rad;
}

}
