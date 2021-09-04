<?php
    /// unlimited time script execution
    set_time_limit(0);

    require_once(dirname(__FILE__) . '/../../define.php');
    require_once(PROJECT_ROOT."controllers/packages/vendor/autoload.php");
    $debugger = new Debugger();

    $debugger->add_property("total_delete",0);


    $setting_instance = new Setting();
    $setting_instance->update_property();
    if ($setting_instance->invoice_delete_time){
        $amount_per_loop = 100;
        $total_process = 0;
        $sale_instance = new Sale($setting_instance->assistant->crud->connection);
        $document_instance = new Document($setting_instance->assistant->crud->connection);
        $process = true;
        while ($process){
            $documents_query = $document_instance->get_documents(array(
                "type" => 1,
                "type_option" => 1
            ),$amount_per_loop,$total_process);
            if ($documents_query->status){
                $documents = $documents_query->data;
                foreach ($documents as $document){
                    $expected_time = $setting_instance->assistant->time->next_time($setting_instance->invoice_delete_time['day'],$setting_instance->invoice_delete_time['hour'],0,"Y-m-d H:i:s",$document['time']);
                    if ($expected_time <= $setting_instance->assistant->time->current_time_stamp()){
                        $delete = $sale_instance->delete($document['document_id']);
                        if (!$delete->status){
                            $debugger->merge_issues_from_other($delete);
                        }
                        $debugger->total_delete++;
                    }
                    $total_process++;
                }

                /// process end when document finish
                if (!$documents){
                    $process = false;
                }
            }
        }

        $debugger->status = 1;
    }

    $setting_instance->assistant->crud->creator("cron_reports",array(
        "cron_type" => "invoice delete",
        "time" => $setting_instance->assistant->time->current_time_stamp(),
        "short_message" => json_encode($debugger->conclusion())
    ));

    print_r($debugger->conclusion());
