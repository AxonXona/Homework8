import React, { Component } from "react";
import chucky from './assets/chucky.jpg'

class Chucky extends Component {
 render() {
 return (
 <div>
 <h2>Child's play</h2>
 <p>Chucky first appeared in the 1988 film Child's Play. In the film, a serial killer named Charles Lee Ray (Brad Dourif), known as 
    "The Lakeshore Strangler" and also by the nickname "Chucky", uses a voodoo ritual to transfer his soul into a Good Guy brand doll after 
    being shot by Detective Mike Norris (Chris Sarandon). Pretending to be an inanimate object, Chucky later is given to young Andy Barclay 
    (Alex Vincent) by his mother Karen Barclay (Catherine Hicks) and begins terrorizing the family. Chucky learns that he can only become human 
    again by possessing the first person he told his real name to- Andy. The Barclays and Norris eventually kill Chucky by setting him on fire 
    and shooting him.</p>
 <p>In Child's Play 2, Chucky is repaired by Play Pals Inc., creator of the Good Guy dolls, leading to his resurrection.
     Chucky continues his pursuit of Andy, who has been placed in foster care. Andy is terrorized at his new home and at school, 
     leading to the deaths of his teacher (Beth Grant), case worker (Grace Zabriskie) and foster parents (Jenny Agutter, Gerrit Graham).
      Meanwhile, Andy's foster sister Kyle (Christine Elise) learns that Chucky is alive. Chased to the Good Guy doll factory, Andy and Kyle 
      kill Chucky by partially melting him with molten plastic and then blowing his head up with an air-hose.</p>
      
      <p>Source: <a href="https://en.wikipedia.org/wiki/Chucky_(Child%27s_Play)">Wikipedia</a></p>
      <img src={chucky} alt="photo of chucky" />;
      <p>img source: <a href="https://www.menshealth.com/entertainment/a37938337/childs-play-chucky-movies-in-order/">Men's Health (weird right)</a> </p>
 </div>
 );
 }
}
export default Chucky;