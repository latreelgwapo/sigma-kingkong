package java;
import java.util.Scanner;
public class greater {
    public static void main(String[] args) {

        int ray = 40000;
        int mark = 30000;
        int chap = 20000;

        Scanner scanray = new Scanner(System.in);
        Scanner marky = new Scanner(System.in);
        Scanner chapy = new Scanner(System.in);

        ray = scanray.nextInt();
        mark = marky.nextInt();
        chap = chapy.nextInt();

        if(ray>mark && ray>chap) {
            System.out.println(ray);
        }else if(mark>ray && mark>chap){
            System.out.println(mark);
        }else if(chap>mark && chap>ray){
            System.out.println(chap);
        }

       } 

    }   
         


     
           
       
       
             
  




            