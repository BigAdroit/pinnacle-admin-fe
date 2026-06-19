import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Crosshair, LucideAngularModule, Save, ShieldCheck } from 'lucide-angular';
// import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router'
import { CommonModule } from '@angular/common';
import { CourseService } from '../../../services/course/course-service';
import { SignalService } from '../../../services/signal/signal-service';
import { ICohort, ICourse } from '../../../utilities/interfaces';

@Component({
  selector: 'app-create-course',
  imports: [FormsModule, CommonModule, LucideAngularModule, ReactiveFormsModule],
  templateUrl: './create-course.html',
  styleUrl: './create-course.css',
})
export class CreateCourse {
  readonly ShieldCheck = ShieldCheck;
    readonly Crosshair = Crosshair;
    readonly Save = Save;
    fb = inject(FormBuilder);
    formGroup! : FormGroup;
    cohortService = inject(CourseService)
    // notify = inject(ToastrService)
    activatedRoute = inject(ActivatedRoute);
    id : any;
    isEdit = false;
    router = inject(Router)
    signalService = inject(SignalService)
    

    ngOnInit(): void {
        
        this.formInit()
        this.activatedRoute.queryParamMap.subscribe((query)=> {
            this.id = query.get("id");
        })

        if(this.id){
            this.isEdit = true;
            this.getStrategyToPatch(this.id);
        }
    }

    getStrategyToPatch(id : string){
      const x = this.signalService.courses();
      let y : any = {};
      x.forEach((x : ICourse)=> {
        if(x.id == id){
          y = x;
        }
      })

      this.formGroup.patchValue({
                name : y.name,
                description : y.description,
                
            })
    }

    formInit(){
        this.formGroup = this.fb.group({
            name : ["", Validators.required],
            description : ["", Validators.required],
        })
    }

    discard(){
        this.formGroup.reset()
        this.router.navigateByUrl("/app/course-management/courses");
    }
   

    onSubmit() {
        const payload = {
            courseName : this.formGroup.value.name,
            description : this.formGroup.value.description,
        }

        this.cohortService.createCourse(payload).subscribe((res : any)=> {
            if(res.isSuccessful){
                // this.notify.success(res.message, "Success")
                this.router.navigateByUrl("/app/course-management/courses")
            }else {
                // this.notify.error(res.message, "Error")
            }
        })
        // console.log('Strategy created:', this.strategy);
    }

    updateStrategy(){
        const payload = {
            id : this.id,
            courseName : this.formGroup.value.name,
            description : this.formGroup.value.description,
            
        }

        this.cohortService.updateCourse(payload).subscribe((res : any)=> {
            if(res.isSuccessful){
                // this.notify.success(res.message, "Success")
                this.router.navigateByUrl("/app/course-management/courses");
            }else {
                // this.notify.error(res.message, "Error")
            }
        })
    }
}
