
import { Images } from './images.model';
export class Actuality {

    id! : number | null;
    nom! : string | null;
    content! : string | null ;
    imageUrl! : string | null ;
    publishedAt! : string;
    updatedAt! : string;
    images! : Images[];


}
