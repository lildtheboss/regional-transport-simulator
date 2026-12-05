/* WORD CARDS for the children's reading: short English meanings for words of the lessons that are not in the
   lexicon, the verb tables or the tutor glossary. One meaning, the one the lessons use. js/core/gloss.js reads this
   after its sentence rules (« porte » after « la » is a door; after « elle » it is « is wearing »).
   tests/content-check.js fails when a word a child can tap has no card: add it here. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const T = `musicien=musician|tiers=thirds|pareilles=the same|ajouter=to add|celle-là=that one|suffit=is enough|assez=enough|huitièmes=eighths|huitième=eighth|chanteur=singer|sixièmes=sixths|sixième=sixth|entraîner=to practise|carré=square|colle=glues|triangle=triangle|coins=corners|fabrique=makes|forme=shape|découpe=cuts out|rectangle=rectangle|pareils=the same|taille=size|spectateurs=audience members|assoient=sit down|placer=to place|cm=cm (centimetres)|décoration=decoration|morceau=piece|morceaux=pieces|bonds=jumps|coupée=cut|égales=equal|étoile=star|étoiles=stars|places=seats|costumes=costumes|aboie=barks|accroche=hangs up|accrochons=let’s hang up|accueille=welcomes|actions=actions|affaires=things|affiche=poster|aidé=helped|ailes=wings|ajoute=adds|aliments=foods
allumer=to light|allumée=lit|allumées=lit|animal=animal|anniversaire=birthday|annonce=announces|annonçais=was announcing|applaudissent=clap|apporter=to bring|apportera=will bring|apportez=bring|apporté=brought|apportent=bring
apprends-moi=teach me|appuyer=to press|arrose=waters|arrêt=stop|article=item|articles=items|assistant=assistant|assistante=assistant|attentifs=paying attention|attentive=paying attention|attrape=catches|attraper=to catch
aucune=none|automne=autumn|autour=around|autrice=author|badge=badge|bain=bath|bas=bottom|bat=beats|bataille=battle|bec=beak|belle=beautiful|belles=beautiful|beurre=butter|billet=ticket|bonbons=sweets|bonhomme=little man
bouche=mouth|bouge=moves|bouger=to move|boules=balls|bout=end|boutique=shop|bras=arm|bravo=well done|brillent=shine|brun=brown|bébé=baby|cabane=cabin|cacher=to hide|cachette=hiding place|cachettes=hiding places
caché=hidden|cachées=hidden|cachés=hidden|carapace=shell|caresse=strokes|cassé=broken|cassée=broken|cassées=broken|catalogue=catalogue|celui-là=that one|centimètres=centimetres|cercle=circle|cet=this|chacun=each one
change=changes|changé=changed|chargée=in charge|chasse=hunt|choc=shock|chère=dear|clair=light|classe=class|classes=classes|clin=wink|coche=ticks|compare=compares|comparé=compared|complets=complete|comprendre=to understand
comptent=count|compté=counted|confie=entrusts|connais=know|connaît=knows|consigne=instruction|continuer=to continue|copie=copies|couteau=knife|couvert=covered|coûtent=cost|crie=shouts|crient=shout|crinière=mane|crié=shouted
crois=think|croque=bites|créais=was creating|crée=creates|créer=to create|cœur=heart|dedans=inside|dehors=outside|dessert=dessert|dessin=drawing|dessiner=to draw|devine=guess|devinent=guess|deviner=to guess
devinette=riddle|devinettes=riddles|deviné=guessed|diagramme=chart|distribue=hands out|distribuées=handed out|doucement=gently|doux=soft|douze=twelve|dring=ring ring!|début=beginning|décharge=unloads|décides=decide
décorations=decorations|décorons=let’s decorate|décoré=decorated|décorée=decorated|décris=describe|décrit=describes|défi=challenge|défilé=fashion show|déneiger=to clear the snow|dépasse=sticks out|dépose=puts down
dérangé=disturbed|désordre=mess|détail=detail|détaillé=detailed|honneur=honour|ombre=shadow|ombres=shadows|œil=eye|endroit=place|endroits=places|enlevé=taken off|enseignante=teacher|entier=whole|entière=whole
enveloppe=envelope|environ=about|envoyées=sent|erreur=mistake|essaie=tries|exactement=exactly|famille=family|fauteuil=armchair|fermé=closed|feuilles=leaves|fiche=card|fiches=cards|fier=proud|finalement=in the end
flotte=floats|flottent=float|foin=hay|foncé=dark|forment=make|forêt=forest|fournitures=supplies|frais=cool|fronce=frowns|féminin=feminine|fêterons=will celebrate|garder=to keep|geste=gesture|glissent=slide
glisser=to slide|glissé=slipped|grand-père=grandfather|grimpe=climbs|groupe=group|gueule=mouth (of an animal)|habillée=dressed|haut=top|haute=high|heureusement=luckily|humeur=mood|hésite=hesitates|image=picture
images=pictures|imaginaire=imaginary|incroyables=incredible|indications=directions|insectes=insects|interview=interview|invente=makes up|invite=invites|inviter=to invite|invité=guest|invités=guests|jardinier=gardener
jeudi=Thursday|joie=joy|joli=pretty|joyeuse=joyful|laine=wool|laissent=leave|laissé=left|laisse-la=leave it|laver=to wash|lecture=reading|lendemain=next day|lever=to lift|ligne=line|liste=list|lunettes=glasses
là-bas=over there|légume=vegetable|air=air|objet=object|objets=objects|étagère=shelf|étal=market stall|instant=moment|intérieur=inside|expérience=experiment|hiver=winter|magique=magic|magnifique=magnificent
maillot=swimsuit|maman=mum|manche=sleeve|mannequin=model|mannequins=models|marquant=marking|masculin=masculine|matinée=morning|meilleure=best|mercredi=Wednesday|mesurer=to measure|miam=yum|miaou=meow|miaule=meows
miaule-t-il=is he meowing|milieu=middle|miroir=mirror|mission=mission|moitié=half|montagne=mountain|moto=motorbike|mouiller=to get wet|mouillé=wet|mouillés=wet|muet=silent|muette=silent|mur=wall|mystère=mystery
mère=mother|mélange=mixes|mélangent=mix|mélanges=mix|mélangé=mixed up|mélangée=mixed up|mélangées=mixed up|mélangés=mixed up|narrateur=narrator|neigera=will snow|nettoie=cleans|ni=nor|nid=nest|nombre=number
nombres=numbers|note=note|nouveau=new|nouvel=new|oublie=forgets|oublié=forgotten|ouvre=opens|page=page|paille=straw|pain=bread|pancarte=sign|papiers=papers|paquets=parcels|paragraphes=paragraphs|partage=shares
partenaire=partner|passage=passage|peau=skin|peindre=to paint|penchant=leaning|pencher=to lean|pensionnaires=residents|petits-enfants=grandchildren|pied=foot|pierre=stone|pile=pile|piquants=spikes|pique-nique=picnic
piste=trail|placés=placed|plaf=splat!|pleure=cries|pleuvra=will rain|plumes=feathers|poche=pocket|poignet=wrist|poing=fist|pompon=pompom|ponds=lay (eggs)|postale=postcard|postales=postcards|pouces=thumbs|presque=almost
pressée=in a hurry|preuve=proof|prochain=next|prochaine=next|programme=programme|prononce=pronounces|proposer=to suggest|propre=clean|pyjama=pyjamas|père=father|queue=tail|quitté=left|raconté=told|rangement=tidying up
rappel=reminder|recherche=search|redis=say again|refait=does again|refuge=animal shelter|relais=relay|relie=links|relire=to reread|relisant=rereading|relisez=reread|relit=rereads|remarque=notices|remplis=fill
remue=wags|rend-il=does he give back|rendez-vous=meeting|rendort=goes back to sleep|rends=give back|renversé=knocked over|renvoie=sends back|repartent=leave again|repartis=left again|repas=meal|reposent=rest
représente=shows|ressemblent=look like|retour=return|retourne=goes back|retrouvé=found again|revenir=to come back|reviendra=will come back|reviens=come back|riant=laughing|rit=laughs|rondes=round|roulant=rolling
roule=rolls|rousse=ginger|rue=street|réagit=reacts|réglés=settled|réparation=repair|répare=repairs|résolu=solved|réveil=alarm clock|salue=greets|satisfaite=satisfied|sautant=jumping|saute=jumps|scolaires=for school
sec=dry|semblant=pretending|serre=squeezes|sert=serves|servir=to serve|servis=served|signée=signed|soin=care|sol=floor|soldes=sales|soleil=sun|solution=solution|sonne=rings|souffle=blows|soufflé=blown|soulèves=lift
soupire=sighs|sourcils=eyebrows|souviens=remember|souvient=remembers|spéciale=special|styliste=fashion designer|suivi=followed|surface=surface|surveille=watches over|sèche=dry|assoit=sits down|endort=falls asleep
envole=flies away|habiller=to get dressed|étonne=is surprised|tableau=board|tablier=apron|tape=taps|tapis=rug|tend=holds out|tendre=to hold out|terminaison=ending|terre=ground|timide=shy|tirent=pull|toc=knock
touchent=touch|toucher=to touch|touché=touched|touffue=bushy|tour=turn|travers=through|traîneau=sledge|trente=thirty|trier=to sort|trésor=treasure|tuteur=tutor|tutrice=tutor|téléphonent=phone|occuper=to take care of
unique=only|unité=unit|uns=ones|utilise=uses|vendredi=Friday|vent=wind|ventes=sales|vide=empty|vides=empty|visible=visible|visite=visit|vive=long live|vole=flies|vole-t-il=does it fly|vélo=bike|vérifie=checks
vérité=truth|yards=yards|âge=age|écrasée=squashed|éliminé=ruled out|étale=spreads out|étiquettes=labels|neuves=new|neuve=new|neufs=new|longues=long|longue=long|oreilles=ears|surprise=surprise|rentrée=back to school
quels=which|quelles=which|quel=which|quelle=which|sac=bag|frigo=fridge|goûter=snack|biscuit=biscuit|biscuits=biscuits|stylo=pen|manger=to eat|jouer=to play|cahier=notebook|été=summer|très=very|frère=brother|fête=party
tête=head|fenêtre=window|petit=little|lit=bed|trois=three|noir=black|jaune=yellow|gâteau=cake|enfant=child|jardin=garden|main=hand|maison=house|lait=milk|lune=moon|écrit=written|texte=text|phrase=sentence|mot=word|mots=words
lettres=letters|u=the letter u|o=the letter o|er=the letters “er”|son=sound|touche=tap|sens=meaning|choisis=choose|ici=here|aidé=helped|dit=says|manque=is missing|faux=false|vrai=true|indice=clue|deuxième=second|premier=first|dernier=last|fin=end|lis=read|écoute=listen|dis-le=say it|dis=say|oncle=uncle|organise=organises`;
  const K = ARA.glossKids = {};
  T.split(/[|\n]/).forEach(x => { const i = x.indexOf('='); if (i > 0) K[x.slice(0, i).trim().replace(/’/g, '\'')] = x.slice(i + 1).trim(); });
})(typeof window !== 'undefined' ? window : globalThis);
