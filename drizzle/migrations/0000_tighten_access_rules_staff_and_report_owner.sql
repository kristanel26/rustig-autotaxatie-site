-- interior_options
DROP POLICY IF EXISTS "Authenticated users can read interior_options" ON public.interior_options;
DROP POLICY IF EXISTS "Authenticated users can insert interior_options" ON public.interior_options;
DROP POLICY IF EXISTS "Authenticated users can update interior_options" ON public.interior_options;

CREATE POLICY "Staff can read interior_options" ON public.interior_options
  FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)));
CREATE POLICY "Staff can insert interior_options" ON public.interior_options
  FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)));
CREATE POLICY "Staff can update interior_options" ON public.interior_options
  FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)));

-- tire_brands
DROP POLICY IF EXISTS "Authenticated users can view tire brands" ON public.tire_brands;
DROP POLICY IF EXISTS "Authenticated users can insert tire brands" ON public.tire_brands;
DROP POLICY IF EXISTS "Authenticated users can update tire brands" ON public.tire_brands;

CREATE POLICY "Staff can view tire brands" ON public.tire_brands
  FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)));
CREATE POLICY "Staff can insert tire brands" ON public.tire_brands
  FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)));
CREATE POLICY "Staff can update tire brands" ON public.tire_brands
  FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)));

-- vehicle_colors (leesregel blijft ongewijzigd)
DROP POLICY IF EXISTS "Authenticated users can insert colors" ON public.vehicle_colors;
DROP POLICY IF EXISTS "Authenticated users can update colors" ON public.vehicle_colors;

CREATE POLICY "Staff can insert colors" ON public.vehicle_colors
  FOR INSERT TO authenticated
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)));
CREATE POLICY "Staff can update colors" ON public.vehicle_colors
  FOR UPDATE TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)))
  WITH CHECK ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)));

-- customers
DROP POLICY IF EXISTS "Authenticated users can view all customers" ON public.customers;
CREATE POLICY "Staff can view all customers" ON public.customers
  FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)) OR (select public.has_role((select auth.uid()), 'appraiser'::public.app_role)));

-- report_share_tokens: de eigenaarsregel "Users can view tokens for their reports" blijft
DROP POLICY IF EXISTS "Anyone can validate tokens" ON public.report_share_tokens;

-- storage: finalized-reports, pad is <rapport-id>/<bestandsnaam>
DROP POLICY IF EXISTS "Authenticated users can read their own reports" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload finalized reports" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can update finalized reports" ON storage.objects;

CREATE POLICY "Report owners can read finalized reports" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'finalized-reports' AND EXISTS (
    SELECT 1 FROM public.reports r
    WHERE r.id::text = (storage.foldername(name))[1] AND r.user_id = (select auth.uid())));
CREATE POLICY "Report owners can upload finalized reports" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'finalized-reports' AND EXISTS (
    SELECT 1 FROM public.reports r
    WHERE r.id::text = (storage.foldername(name))[1] AND r.user_id = (select auth.uid())));
CREATE POLICY "Report owners can update finalized reports" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'finalized-reports' AND EXISTS (
    SELECT 1 FROM public.reports r
    WHERE r.id::text = (storage.foldername(name))[1] AND r.user_id = (select auth.uid())))
  WITH CHECK (bucket_id = 'finalized-reports' AND EXISTS (
    SELECT 1 FROM public.reports r
    WHERE r.id::text = (storage.foldername(name))[1] AND r.user_id = (select auth.uid())));