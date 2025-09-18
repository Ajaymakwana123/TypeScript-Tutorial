1. Tuples
   -> tuple ma tame fix kri ne kaho 6o ke kya-kya elements reshe e pele thi j fix hoy

Ex -> let arr = [string, number] = ["ajay",23];

2. Enumerations
   -> predefin sets ne use krva mate enum krine class nu name aapine banavama aave che

Ex -> enum StatusCode {
GETDATA = "Data Get sucessfully 200",
EROR = "Data Not Get 404"
}

use ===> StatusCode.EROR

3. Any
   -> variable ne koy pn type define no krvi, by default je varialbe define thay tene 'any' kevay, ema kai pan save kri sako aagal jayne

Ex-> let a; (a no type any)

4. unknown
   -> varible ma tame koy bhi value use kri sako pn jyare pn eno use krvo hoy tyr pela type check krvo pade pachi j eno use kri sako

5. Void
   ->function jo kai pn return no krtu hoy to tyre function ne 'void' return kre 6 and type hoy to e lakhvu pade

Ex-> function abcd(): void {
console.log("hy");
}

6. null
   -> variable ne null kri dyo pachi kyrey use kro to error aape

7. Infrence
   -> mtlb ke varible ne type no kyo and direct value aapo and value joy ne automatically type define kr dey tene infrence kevay

8. Annotations
   -> let a: number aama ': number' annotation kevay 6

Ex=> let b: number | boolean | string;
b = 12;
b= true;
b= "huy";

9. Interface
   -> multiple interface creat kri sako same name na alag alag value sathe

10. type
    -> varialbe ne define kre k kyo type no che. main ue tyre thay jayare multiple ek variable ma
    multiple type aapvana hoy

EX-> type fg = string | number | null;

11. constructor
    -> koy bhi class run krvi tyre savthi pela consturctor chale che ,jayre direct constructor ma variable add krvi tyre public krvu jaruri 6 varible ne like 'constructor( public name: string,.....)'

12. this
    -> class ni under koy bhi varbile hoy ene method ma access krv mate this.{variblename} thi access krvo pade 6

13. Access modifers (public, private, protected)
    -> protected mtlb ke variable jya extend kro hoy tya and parant ma use kri sakvi

14. optional properties
    -> in constructor jo koy value nakhvo no hoy and ena vagar pan chalvvu hoy tene kehvay, variable ni agal '?' lakhvano hoy

Ex -> constructor( public name: string,public age?: 22)

15. parmaeter properties
    -> constructor( public name: string, public male: boolean) aama je public lakhu 6 e parameter properties che

16. getter setter
    -> value get and change krv mate use thay

17. static members
    -> je vastu ne instance banava vgr mtlb ke 'new' krine name lakhiye ena vagar acess krvo hoy en mate static no use thay 6

Ex -> class hoy{
static version = 21;
}

18. reset parameters
    -> jyare bov badha variable hoy tyre eno use thay 6 ene spred pn kevay che '...int', bov badhi arrgs me ek j varible ma save kri sakhvi as a array

Ex -> function sum(...arr: number[]){
log// [1,2,3,4,5]
}

sum(1,2,3,4,5)

19. Overloading
    -> same name na multiple function hoy and params alag alag hoy

20. Generics
    -> function use krti vakhte kevi ke function argument ne kai type ma treat krshe.

Ex -> function abcd<T>(a: T){}

abcd<string>("hy");
abcd<number>(12);
// aama <> generics je ema kai pan alphabet rakhi sako capital ma

21. type assertion
    -> mtlb ke tame typescript krta vadhre jano 6o k varible to type su che and ene tame change pn kri sako cho

22. Non-null assertion operator
    -> mtlb ke varible koy di null ny hoy

Ex -> let a : null | undefined| string;
a ="hy"l";
a!

23. Type Guards
    -> mtlb ke type narrowing, jyre ghana badha type mixer hoy tyre if else no use kri typeof operation no use kri ne clear kri sako cho kyo type che