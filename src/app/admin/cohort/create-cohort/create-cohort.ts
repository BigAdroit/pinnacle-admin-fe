import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Crosshair, LucideAngularModule, Save, ShieldCheck } from 'lucide-angular';
// import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { CohortService } from '../../../services/cohort/cohort-service';
import { SignalService } from '../../../services/signal/signal-service';
import { ICohort } from '../../../utilities/interfaces';

@Component({
  selector: 'app-create-cohort',
  imports: [FormsModule, CommonModule, LucideAngularModule, ReactiveFormsModule],
  templateUrl: './create-cohort.html',
  styleUrl: './create-cohort.css',
})
export class CreateCohort {
  readonly ShieldCheck = ShieldCheck;
    readonly Crosshair = Crosshair;
    readonly Save = Save;
    fb = inject(FormBuilder);
    formGroup! : FormGroup;
    cohortService = inject(CohortService)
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
      const x = this.signalService.cohorts();
      let y : any = {};
      x.forEach((x : ICohort)=> {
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
        this.router.navigateByUrl("/app/strategies");
    }
   

    onSubmit() {
        const payload = {
            name : this.formGroup.value.name,
            description : this.formGroup.value.description,
        }

        this.cohortService.createCohort(payload).subscribe((res : any)=> {
            if(res.isSuccessful){
                // this.notify.success(res.message, "Success")
                this.router.navigateByUrl("/app/cohort")
            }else {
                // this.notify.error(res.message, "Error")
            }
        })
        // console.log('Strategy created:', this.strategy);
    }

    updateStrategy(){
        const payload = {
            id : this.id,
            name : this.formGroup.value.name,
            description : this.formGroup.value.description,
            
        }

        this.cohortService.updateCohort(payload).subscribe((res : any)=> {
            if(res.isSuccessful){
                // this.notify.success(res.message, "Success")
                this.router.navigateByUrl("/app/cohort");
            }else {
                // this.notify.error(res.message, "Error")
            }
        })
    }
}
