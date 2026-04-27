import React, { Component } from "react";
import scream from './assets/scream.png';

class Ghostface extends Component {
 render() {
 return (
 <div>
 <h2>Scream</h2>
 <p>Ghostface is an identity that is adopted by the main antagonists of the Scream franchise. The figure was originally created by Kevin Williamson,
     and is primarily mute in person but voiced over the phone by Roger L. Jackson, regardless of who is behind the mask (as all killers use a 
     voice changer utilizing that exact voice, starting in person with Scream). The disguise has been adopted by various characters in the 
     movies and in the third season of the television series.</p>
 <p>Ghostface debuted in Scream (1996) as a disguise used by teenagers Billy Loomis (Skeet Ulrich) and Stu Macher (Matthew Lillard), 
    during their killing spree in the fictional town of Woodsboro.[9] The mask was a popular Halloween costume created and designed by Fun
     World costume company before being chosen by Marianne Maddalena and Craven for the film.[10] The identity is used primarily as a disguise
      for the antagonists of each film to conceal their identities while conducting serial murders, and as such has been portrayed by several
       actors.</p>
       <p>Source: <a href="https://en.wikipedia.org/wiki/Ghostface_(Scream)">Wikipedia</a></p>
       <img src={scream} alt="photo of ghostface" />;
       <p>img source: <a href="https://collegian.tccd.edu/48106/entertainment/entertainment-ghostface-is-back-with-unrelenting-vengeance/">Collegian</a> </p>
 </div>
 
 );
 }
}
export default Ghostface;