import React, { Component } from "react";
import jason from './assets/jason.jpg'

class Jason extends Component {
 render() {
 return (
 <div>
 <h2>Friday the 13th</h2>
 <p>Jason Voorhees is a fictional character and the antagonist of the Friday the 13th franchise. 
    He first appeared in Friday the 13th (1980) as the young son of camp-cook-turned-killer Pamela Voorhees, in which he was
     portrayed by Ari Lehman. Created by Victor Miller, with contributions by Ron Kurz, Sean S. Cunningham and Tom Savini, Jason was not
      originally intended to carry the series as the main antagonist. The character has subsequently been represented in various other media, 
      including novels, video games, and comic books.</p>
 <p>The character has primarily been an antagonist in the films, whether by stalking and killing the other characters,
     or acting as a psychological threat to the protagonist, as in the case of Friday the 13th: A New Beginning. Since Lehman's portrayal,
      the character has been represented by numerous actors and stuntmen, sometimes by more than one at a time; this has caused some controversy
       as to who should receive credit for the portrayal. Kane Hodder is the best known of the stuntmen to portray Jason, having played the 
       character in four consecutive films.</p>

       <p>Source: <a href="https://en.wikipedia.org/wiki/Jason_Voorhees">Wikipedia</a></p>
       <img src={jason} alt="photo of jason" />;
       <p>img source: <a href="https://en.wikipedia.org/wiki/Jason_Voorhees#/media/File:Jason_Voorhees_(Ken_Kirzinger).jpg">Wikipedia image</a> </p>
 </div>
 );
 }
}
export default Jason;